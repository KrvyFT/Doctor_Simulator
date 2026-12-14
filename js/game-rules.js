        function getDeptName(id) {
            const d = DEPARTMENTS.find(d => d.id === id);
            return d ? d.name : id;
        }

        function getDeptShortName(id) {
            const d = DEPARTMENTS.find(d => d.id === id);
            return d ? d.shortName : id;
        }

        function getDifficultyMultiplier(diff) {
            const map = { easy: 0.8, normal: 1.0, hard: 1.1, hell: 1.25 };
            return map[diff] || 1.0;
        }

        function getDifficultyName(diff) {
            return { easy: '简单', normal: '普通', hard: '困难', hell: '地狱' }[diff] || '普通';
        }

        function getTimeMultiplier(diff) {
            const map = { easy: 0.8, normal: 1.0, hard: 1.1, hell: 1.25 };
            return map[diff] || 1.0;
        }

        function getDeathCountdown(diff) {
            const map = { easy: 90, normal: 70, hard: 55, hell: 40 };
            return map[diff] || 70;
        }

        function getDeteriorationMultiplier(diff) {
            const map = { easy: 0.5, normal: 1.0, hard: 1.5, hell: 2.0 };
            return map[diff] || 1.0;
        }

        function getDiagnosisOptionCount(diff) {
            const map = { easy: 3, normal: 4, hard: 5, hell: 5 };
            return map[diff] || 4;
        }

        function getShiftRange(type) {
            if (type === 'day') return { start: 8 * 60, end: 17 * 60 };
            return { start: 17 * 60, end: 8 * 60 + 24 * 60 };
        }

        function formatTime(minutes) {
            const absMin = ((Math.floor(minutes) % (24 * 60)) + 24 * 60) % (24 * 60);
            const h = Math.floor(absMin / 60);
            const m = Math.floor(absMin % 60);
            return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
        }

        function getSeverityTier(complexity) {
            if (complexity >= -15) return 0;
            if (complexity >= -30) return 1;
            if (complexity >= -50) return 2;
            if (complexity >= -70) return 3;
            if (complexity >= -90) return 4;
            return 5;
        }

        function getDisplayFace(faceId, tier) {
            if (faceId) return faceId;
            if (tier <= 0) return 'F0';
            if (tier === 1) return 'F1';
            if (tier === 2) return 'F2';
            if (tier === 3) return 'F3';
            if (tier === 4) return 'F4';
            return 'F5';
        }

        function getSlotLabel(slotKey) {
            if (!slotKey) return '值班区';
            if (slotKey.startsWith('op-')) {
                return (gameState.shiftType === 'night' ? '急诊留观' : '门诊') + slotKey.replace('op-', '');
            }
            if (slotKey.startsWith('wd-')) return '病房' + slotKey.replace('wd-', '') + '床';
            return slotKey;
        }

        function getDeptPrimaryName(deptId) {
            const map = { urology: '泌尿外科', general_surgery: '普外科', general_internal: '普内科',
                pulmonology: '呼吸内科', cardiology: '心内科', nephrology: '肾内科', neurology: '神经内科',
                neurosurgery: '神经外科', endocrinology: '内分泌科', gastroenterology: '消化内科', oncology: '肿瘤科',
                immunology: '免疫科', ent: '耳鼻喉科', dermatology: '皮肤科', hematology: '血液科', psychiatry: '精神科',
                hepatobiliary: '肝胆内科'
            };
            return map[deptId] || deptId;
        }

        function makeUid() {
            return 'p_' + Date.now() + '_' + Math.floor(Math.random() * 10000);
        }

        function getCasePool(deptId) {
            return (window.CASES_DATA && window.CASES_DATA[deptId]) || [];
        }

        function getRandomCase(deptId, excludeIds) {
            const pool = getCasePool(deptId).filter(c => !excludeIds || !excludeIds.has(c.id));
            if (pool.length === 0) return null;
            return pool[Math.floor(Math.random() * pool.length)];
        }

        function getCaseById(caseId) {
            if (!window.CASES_DATA) return null;
            for (const dept in window.CASES_DATA) {
                const found = window.CASES_DATA[dept].find(c => c.id === caseId);
                if (found) return found;
            }
            return null;
        }

        function getDiagnosisOptionsForDifficulty(caseData, difficulty) {
            const correctOpt = caseData.diagnosisOptions.find(o => o.correct);
            const others = caseData.diagnosisOptions.filter(o => !o.correct);
            const count = getDiagnosisOptionCount(difficulty);
            const neededOthers = count - 1;
            let selectedOthers = others.slice(0, neededOthers);
            return [correctOpt, ...selectedOthers];
        }

        function isDeferredCareCase(caseData) {
            return !(caseData?.correctDrugIds || []).length &&
                !(caseData?.correctDeviceIds || []).length;
        }

        function getShortDrugChoices(caseData) {
            const correctIds = caseData.correctDrugIds || [];
            const decoyIds = caseData.decoyDrugIds || [];
            const choices = [];
            correctIds.forEach(id => {
                const d = DRUGS.find(d => d.id === id);
                if (d) choices.push({ id: d.id, label: d.displayName, quality: 'correct' });
            });
            decoyIds.forEach(id => {
                const d = DRUGS.find(d => d.id === id);
                if (d) choices.push({ id: d.id, label: d.displayName, quality: 'harmful' });
            });
            // Add generic decoys to reach at least 4 or add "暂不开药"
            const extraDecoys = DRUGS.filter(d => !choices.find(c => c.id === d.id) && d.harmful !== true).slice(0,
                4);
            if (isDeferredCareCase(caseData)) {
                choices.push({ id: 'no_drug', label: '暂不开药，完善检查并请专科评估', quality: 'correct' });
            }
            extraDecoys.forEach(d => {
                if (!choices.find(c => c.id === d.id) && choices.length < 6) {
                    choices.push({ id: d.id, label: d.displayName, quality: 'suboptimal' });
                }
            });
            // ensure at least 4
            while (choices.length < 4) {
                const d = DRUGS[Math.floor(Math.random() * DRUGS.length)];
                if (!choices.find(c => c.id === d.id)) {
                    choices.push({ id: d.id, label: d.displayName, quality: 'suboptimal' });
                }
            }
            return choices;
        }

        function getShortDeviceChoices(caseData) {
            const correctIds = caseData.correctDeviceIds || [];
            const choices = [];
            correctIds.forEach(id => {
                const d = DEVICES.find(d => d.id === id);
                if (d) choices.push({ id: d.id, label: d.displayName, quality: 'correct' });
            });
            const extraDevices = DEVICES.filter(d => !choices.find(c => c.id === d.id)).slice(0, 5);
            extraDevices.forEach(d => {
                if (choices.length < 6) choices.push({ id: d.id, label: d.displayName, quality: 'suboptimal' });
            });
            while (choices.length < 4 && DEVICES.length > choices.length) {
                const d = DEVICES[Math.floor(Math.random() * DEVICES.length)];
                if (!choices.find(c => c.id === d.id)) choices.push({ id: d.id, label: d.displayName,
                    quality: 'suboptimal' });
            }
            return choices;
        }

        function escapeHtml(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function prefersReducedMotion() {
            return gameState.settings.reduceMotion ||
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }

        function applyStaggerEntrance(root, selector, maxItems = 8) {
            if (!root || prefersReducedMotion()) return;
            const items = Array.from(root.querySelectorAll(selector)).slice(0, maxItems);
            items.forEach((item, index) => {
                item.style.setProperty('--stagger-index', String(index));
                item.classList.add('stagger-enter');
                item.addEventListener('animationend', () => {
                    item.classList.remove('stagger-enter');
                    item.style.removeProperty('--stagger-index');
                }, { once: true });
            });
        }

        function applyMotionPreference() {
            document.documentElement.classList.toggle('reduce-motion', !!gameState.settings.reduceMotion);
        }

        function getCorrectTreatmentText(caseData) {
            const names = [];
            (caseData.correctDrugIds || []).forEach(id => {
                const drug = DRUGS.find(item => item.id === id);
                if (drug && !names.includes(drug.displayName)) names.push(drug.displayName);
            });
            (caseData.correctDeviceIds || []).forEach(id => {
                const device = DEVICES.find(item => item.id === id);
                if (device && !names.includes(device.displayName)) names.push(device.displayName);
            });
            return names.length ? names.join('；') : '暂不开药';
        }

        function getCorrectDiagnosisText(caseData) {
            const option = (caseData.diagnosisOptions || []).find(item => item.correct);
            return option ? option.label : (caseData.title || '未知诊断');
        }

        function getSurgeryById(surgeryId) {
            return (typeof SURGERIES !== 'undefined' && SURGERIES.find(s => s.id === surgeryId)) || null;
        }

        function getSurgeryChoicesForCase(caseData) {
            if (!caseData) {
                return { hasSurgicalIndication: false, choices: [] };
            }
            const baseId = caseData.baseCaseId || String(caseData.id || '').split('__')[0];
            const plan = (typeof CASE_SURGERY_PLANS !== 'undefined' && CASE_SURGERY_PLANS[baseId]) || null;
            let rawChoices = [];
            let hasSurgicalIndication = false;

            if (plan && plan.correctId) {
                hasSurgicalIndication = true;
                const correctSurg = getSurgeryById(plan.correctId);
                if (correctSurg) {
                    rawChoices.push({ ...correctSurg, correct: true });
                }
                (plan.decoyIds || []).forEach(id => {
                    const decoy = getSurgeryById(id);
                    if (decoy && !rawChoices.some(c => c.id === decoy.id)) {
                        rawChoices.push({ ...decoy, correct: false });
                    }
                });
            } else {
                const dept = caseData.department || gameState.department;
                const decoyIds = (typeof DEPT_DEFAULT_DECOY_SURGERIES !== 'undefined' && DEPT_DEFAULT_DECOY_SURGERIES[dept]) ||
                    ['lap_appendectomy', 'lap_cholecystectomy', 'chest_tube_drainage'];
                decoyIds.forEach(id => {
                    const decoy = getSurgeryById(id);
                    if (decoy && !rawChoices.some(c => c.id === decoy.id)) {
                        rawChoices.push({ ...decoy, correct: false });
                    }
                });
            }

            // Ensure exactly 3 distinct choices
            if (typeof SURGERIES !== 'undefined') {
                for (let i = 0; i < SURGERIES.length && rawChoices.length < 3; i++) {
                    const candidate = SURGERIES[i];
                    if (!rawChoices.some(c => c.id === candidate.id)) {
                        rawChoices.push({ ...candidate, correct: false });
                    }
                }
            }
            rawChoices = rawChoices.slice(0, 3);

            // Deterministic rotation by baseId so the correct surgery is not always first
            if (rawChoices.length === 3) {
                let hash = 0;
                for (let i = 0; i < baseId.length; i++) {
                    hash = (hash * 31 + baseId.charCodeAt(i)) % 997;
                }
                const shift = hash % 3;
                rawChoices = rawChoices.slice(shift).concat(rawChoices.slice(0, shift));
            }

            return { hasSurgicalIndication, choices: rawChoices };
        }
