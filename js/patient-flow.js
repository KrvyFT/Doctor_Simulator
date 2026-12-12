        function selectPatient(patientId, slotKey) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || (p.status !== 'active' && p.status !== 'waiting')) return;
            gameState.selectedPatientId = patientId;
            renderHUD();
        }

        function getSelectedPatient() {
            return gameState.patients.find(p => p.uid === gameState.selectedPatientId && p.status === 'active') ||
                null;
        }

        function getPatientBySlot(slotKey) {
            return gameState.patients.find(p => p.slotKey === slotKey && p.status === 'active') || null;
        }

        // ========== SPAWN PATIENTS ==========
        function addScheduledEvent(type, atMinutes, data = {}) {
            gameState.scheduledEvents.push({
                id: 'event_' + Date.now() + '_' + Math.random(),
                type,
                atMinutes,
                ...data
            });
            gameState.scheduledEvents.sort((a, b) => a.atMinutes - b.atMinutes);
        }

        function scheduleNextPatient(delayMin) {
            if (gameState.overtimeActive) return;
            const unused = getCasePool(gameState.department).filter(c => !gameState.usedCaseIds.has(c.baseCaseId || c.id));
            if (unused.length === 0) return;
            let atMinutes = gameState.gameMinutes + Math.round(Math.max(40, Math.min(70, delayMin)));
            if (gameState.shiftType === 'day' &&
                (gameState.difficulty === 'easy' || gameState.difficulty === 'normal') &&
                atMinutes >= 12 * 60 && atMinutes < 13 * 60 + 30) {
                atMinutes = 13 * 60 + 30;
            }
            addScheduledEvent('normal', atMinutes);
        }

        function scheduleCriticalCheckpoint() {
            if (!usesCriticalCheckpoint()) return;
            const duration = gameState.endMinutes - gameState.startMinutes;
            addScheduledEvent('criticalCheckpoint', gameState.startMinutes + Math.floor(duration * 0.4));
        }

        function usesCriticalCheckpoint() {
            return gameState.difficulty === 'hell' ||
                (gameState.mode === 'campaign' && gameState.shiftNumber === 8);
        }

        function getCurrentCriticalCount() {
            return gameState.patients.filter(p =>
                p.critical && (p.status === 'active' || p.status === 'waiting')
            ).length;
        }

        function getUnusedCriticalCases() {
            return getCasePool(gameState.department).filter(c =>
                c.critical && !gameState.usedCaseIds.has(c.baseCaseId || c.id)
            );
        }

        function getSeenCriticalCases() {
            return getCasePool(gameState.department).filter(c =>
                c.critical && gameState.usedCaseIds.has(c.baseCaseId || c.id)
            );
        }

        function spawnCriticalForPressure() {
            const unseen = getUnusedCriticalCases();
            if (unseen.length) {
                const chosen = unseen[Math.floor(Math.random() * unseen.length)];
                return spawnPatient(chosen, { allowVariant: false });
            }
            const seen = getSeenCriticalCases();
            if (seen.length) {
                const chosen = seen[Math.floor(Math.random() * seen.length)];
                return spawnPatient(chosen, { allowVariant: true });
            }
            return null;
        }

        function spawnInitialPatients() {
            const count = gameState.shiftType === 'day' ?
                (gameState.difficulty === 'hard' || gameState.difficulty === 'hell' ? 3 : 2) : 3;
            const mustHaveTwoCritical = usesCriticalCheckpoint();
            const criticalCases = getCasePool(gameState.department)
                .filter(c => c.critical)
                .sort(() => Math.random() - 0.5);
            if (mustHaveTwoCritical) {
                const uniqueCritical = [];
                const usedBases = new Set();
                for (const c of criticalCases) {
                    const baseId = c.baseCaseId || c.id;
                    if (usedBases.has(baseId)) continue;
                    usedBases.add(baseId);
                    uniqueCritical.push(c);
                    if (uniqueCritical.length === 2) break;
                }
                uniqueCritical.forEach(c => spawnPatient(c));
            }
            const available = getCasePool(gameState.department)
                .filter(c => !gameState.usedCaseIds.has(c.baseCaseId || c.id));
            while (gameState.patients.length < count && available.length) {
                const index = Math.floor(Math.random() * available.length);
                const chosen = available.splice(index, 1)[0];
                spawnPatient(chosen);
            }
            scheduleNextPatient(40 + Math.random() * 30);
            scheduleCriticalCheckpoint();
        }

        function spawnRandomPatient(options = {}) {
            const unused = getCasePool(gameState.department).filter(c =>
                !gameState.usedCaseIds.has(c.baseCaseId || c.id)
            );
            if (unused.length === 0) {
                if (!options.allowVariant) return null;
                const seen = getCasePool(gameState.department).filter(c =>
                    gameState.usedCaseIds.has(c.baseCaseId || c.id)
                );
                if (!seen.length) return null;
                return spawnPatient(seen[Math.floor(Math.random() * seen.length)], { allowVariant: true });
            }
            const caseData = unused[Math.floor(Math.random() * unused.length)];
            return spawnPatient(caseData);
        }

        function makeCaseVariant(caseData) {
            let variantNumber = 1;
            let variantId = (caseData.baseCaseId || caseData.id) + '__v' + variantNumber;
            while (getCaseById(variantId)) {
                variantNumber++;
                variantId = (caseData.baseCaseId || caseData.id) + '__v' + variantNumber;
            }
            return {
                ...caseData,
                id: variantId,
                baseCaseId: caseData.baseCaseId || caseData.id,
                title: caseData.title + '（变体）',
                ageRange: [...(caseData.ageRange || [30, 50])]
            };
        }

        function spawnPatient(caseData, options = {}) {
            const baseCaseId = caseData.baseCaseId || caseData.id;
            if (gameState.usedCaseIds.has(baseCaseId)) {
                if (!options.allowVariant) return null;
                caseData = makeCaseVariant(caseData);
            } else {
                gameState.usedCaseIds.add(baseCaseId);
            }
            const needsWard = gameState.shiftType === 'night' || caseData.critical || caseData.needsAdmission;
            const freeSlot = findFreeSlot(needsWard, gameState.shiftType === 'night');
            const patient = {
                uid: makeUid(),
                caseId: caseData.id,
                baseCaseId,
                caseData,
                name: randomName(caseData.sex),
                age: randomAge(caseData.ageRange),
                sex: caseData.sex,
                slotKey: freeSlot,
                status: freeSlot ? 'active' : 'waiting',
                visitMinutes: gameState.gameMinutes,
                spawnMinutes: gameState.gameMinutes,
                phase: 'HISTORY',
                label: caseData.initialLabel,
                complexity: caseData.initialComplexity,
                faceId: caseData.initialFace,
                severityTier: getSeverityTier(caseData.initialComplexity),
                critical: caseData.critical,
                canBecomeCritical: !!caseData.canBecomeCritical,
                criticalPrevented: false,
                criticalProgressionTimer: caseData.canBecomeCritical ?
                    Math.max(20, (caseData.deteriorationInterval || 50) * 0.8) : null,
                stabilized: false,
                examsDone: [],
                diagnosisId: null,
                diagnosisCorrect: null,
                diagnosisScored: false,
                drugsUsed: [],
                devicesUsed: [],
                drugsConfirmed: false,
                devicesConfirmed: false,
                deteriorationTimer: caseData.deteriorationInterval || 50,
                deathCountdown: caseData.critical ? getDeathCountdown(gameState.difficulty) : null,
                countdownNotified: false,
                waitTimer: 0,
                needsAdmission: caseData.needsAdmission,
                hasSeenPhysicalExam: false,
                treatOutcome: null,
                treatmentResolved: false,
                followupDone: false,
                isFollowup: false
            };
            if (caseData.critical) {
                gameState.criticalSpawned++;
            }
            gameState.patients.push(patient);
            if (freeSlot) {
                pushNotification('admit', patient.uid, patient.slotKey, caseData.title);
            } else {
                gameState.waitingQueue.push(patient.uid);
                pushNotification('admit', patient.uid, 'waiting', caseData.title + '（候诊）');
            }
            renderHUD();
            return patient;
        }

        function processScheduledEvents() {
            if (gameState.screen !== 'game') return;
            const due = gameState.scheduledEvents
                .filter(event => event.atMinutes <= gameState.gameMinutes)
                .sort((a, b) => a.atMinutes - b.atMinutes);
            if (due.length === 0) return;
            const dueIds = new Set(due.map(event => event.id));
            gameState.scheduledEvents = gameState.scheduledEvents.filter(event => !dueIds.has(event.id));
            let handledNormalEvent = false;
            const finalMinutes = gameState.gameMinutes;
            due.forEach(event => {
                gameState.gameMinutes = event.atMinutes;
                if (gameState.overtimeActive && (event.type === 'followup' || event.type === 'normal')) return;
                if (event.type === 'normal') {
                    spawnRandomPatient({ allowVariant: false });
                    handledNormalEvent = true;
                } else if (event.type === 'criticalCheckpoint') {
                    if (usesCriticalCheckpoint() && getCurrentCriticalCount() < 2) {
                        spawnCriticalForPressure();
                    }
                } else if (event.type === 'followup') {
                    spawnFollowup(event.snapshot);
                }
            });
            gameState.gameMinutes = finalMinutes;
            if (handledNormalEvent && !gameState.overtimeActive) {
                scheduleNextPatient(40 + Math.random() * 30);
            }
        }

        function spawnFollowup(snapshot) {
            if (!snapshot || gameState.overtimeActive) return;
            const baseCaseId = snapshot.baseCaseId || String(snapshot.caseId || '').split('__')[0];
            const caseData = getCaseById(baseCaseId);
            if (!caseData) return;
            const worsened = snapshot.critical || (snapshot.severityTier || 0) >= 3 ||
                ['F3', 'F4', 'F5', 'F6', 'F7'].includes(snapshot.faceId);
            const needsWard = worsened;
            const freeSlot = findFreeSlot(
                needsWard,
                gameState.shiftType === 'night' && !needsWard
            );
            const followup = {
                uid: makeUid(),
                caseId: baseCaseId,
                baseCaseId,
                caseData,
                name: snapshot.name + '（复诊）',
                age: snapshot.age,
                sex: snapshot.sex,
                slotKey: freeSlot,
                status: freeSlot ? 'active' : 'waiting',
                visitMinutes: gameState.gameMinutes,
                spawnMinutes: gameState.gameMinutes,
                phase: 'HISTORY',
                label: '复诊：' + snapshot.label,
                complexity: Math.max(-100, snapshot.complexity || -30),
                faceId: snapshot.faceId || caseData.initialFace,
                severityTier: Math.max(snapshot.severityTier || 2, 2),
                critical: !!snapshot.critical || snapshot.severityTier >= 5,
                stabilized: false,
                canBecomeCritical: !!caseData.canBecomeCritical,
                criticalPrevented: false,
                criticalProgressionTimer: null,
                examsDone: [],
                diagnosisId: null,
                diagnosisCorrect: null,
                drugsUsed: [],
                devicesUsed: [],
                drugsConfirmed: false,
                devicesConfirmed: false,
                deteriorationTimer: 50,
                deathCountdown: (!!snapshot.critical || snapshot.severityTier >= 5) ?
                    getDeathCountdown(gameState.difficulty) : null,
                countdownNotified: false,
                waitTimer: 0,
                needsAdmission: needsWard,
                hasSeenPhysicalExam: false,
                treatOutcome: null,
                followupDone: false,
                isFollowup: true
            };
            gameState.patients.push(followup);
            if (freeSlot) {
                pushNotification('followup', followup.uid, followup.slotKey, '复诊：' + snapshot.label);
            } else {
                gameState.waitingQueue.push(followup.uid);
                pushNotification('followup', followup.uid, 'waiting', '复诊候诊：' + snapshot.label);
            }
            renderHUD();
        }

        function handleDischarge(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.status !== 'active') return;
            const unstableFaceIds = ['F3', 'F4', 'F5', 'F6', 'F7'];
            const isUnstable = unstableFaceIds.includes(p.faceId) ||
                (p.faceId === 'F8' && !p.stabilized);
            const snapshot = {
                name: p.name,
                age: p.age,
                sex: p.sex,
                caseId: p.caseId,
                baseCaseId: getBaseCaseId(p),
                label: p.label,
                complexity: p.complexity,
                faceId: p.faceId,
                severityTier: p.severityTier,
                critical: p.critical
            };
            p.status = 'discharged';
            const dischargedFrom = p.slotKey;
            p.slotKey = null;
            if (isUnstable) {
                gameState.unstableDischarges++;
                gameState.score = Math.max(0, (gameState.score || 0) - 30);
            }
            pushNotification('followup', p.uid, dischargedFrom || '已出院', p.name + ' 已办理出院');
            if (!gameState.overtimeActive && (isUnstable ? Math.random() < 0.15 : Math.random() < 0.05)) {
                const midpoint = gameState.startMinutes +
                    Math.floor((gameState.endMinutes - gameState.startMinutes) / 2);
                const latest = gameState.endMinutes - 30;
                const earliest = Math.max(midpoint, gameState.gameMinutes + 5);
                if (earliest < latest) {
                    const atMinutes = Math.floor(earliest + Math.random() * (latest - earliest));
                    addScheduledEvent('followup', atMinutes, { snapshot });
                }
            }
            saveGame();
            renderHUD();
        }

        function movePatientToWard(p, wardKey) {
            p.slotKey = wardKey;
            p.status = 'active';
            p.needsAdmission = true;
            pushNotification('admit', p.uid, p.slotKey, p.name + ' 已转至' + getSlotLabel(wardKey));
            closeModal();
            advanceTime(15, 'admit');
            renderHUD();
        }

        function transferPatientOut(p) {
            p.status = 'transferred_out';
            p.slotKey = null;
            pushNotification('followup', p.uid, '已转科', p.name + ' 已申请转科');
            closeModal();
            advanceTime(15, 'transfer');
            renderHUD();
        }

        function showUrgentWardVacate(p) {
            const wardPatients = gameState.patients
                .filter(item => item.status === 'active' && item.slotKey?.startsWith('wd-'))
                .sort((a, b) => a.slotKey.localeCompare(b.slotKey));
            let html = `<div class="modal-header"><h2>加急腾床 · ${escapeHtml(p.name)}</h2>
                <button class="modal-close" id="modalClose" aria-label="关闭">×</button></div>
                <div class="modal-body"><p>请选择一名当前病房患者办理出院：</p>`;
            wardPatients.forEach(patient => {
                html += `<div class="short-list-option" data-urgent-discharge-uid="${escapeHtml(patient.uid)}" role="button" tabindex="0" style="cursor:pointer;">
                    <span>${escapeHtml(patient.name)}</span>
                    <span style="color:var(--muted);font-size:12px;">${escapeHtml(getSlotLabel(patient.slotKey))}</span>
                </div>`;
            });
            html += `</div><div class="modal-actions"><button class="btn-secondary" id="urgentVacateCancel">取消</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('urgentVacateCancel').addEventListener('click', closeModal);
            document.querySelectorAll('[data-urgent-discharge-uid]').forEach(row => {
                const choosePatient = () => {
                    const chosen = gameState.patients.find(item =>
                        item.uid === row.dataset.urgentDischargeUid
                    );
                    if (!chosen || chosen.status !== 'active' ||
                        !chosen.slotKey?.startsWith('wd-')) return;
                    const freedWard = chosen.slotKey;
                    handleDischarge(chosen.uid);
                    if (!gameState.patients.some(item => item.uid === p.uid &&
                            item.status === 'active')) return;
                    movePatientToWard(p, freedWard);
                };
                row.addEventListener('click', choosePatient);
                row.addEventListener('keydown', event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        choosePatient();
                    }
                });
            });
        }

        function handleTransfer(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.status !== 'active') return;
            const freeWard = findFreeSlot(true, false);
            const alreadyInWard = p.slotKey?.startsWith('wd-');
            if (!alreadyInWard) {
                if (freeWard) {
                    showModal('收治入院', '患者将转入当前空病房床。', [{
                        label: '收治入院',
                        action: () => movePatientToWard(p, freeWard)
                    }, {
                        label: '申请转科',
                        action: () => transferPatientOut(p),
                        cls: 'btn-secondary'
                    }, {
                        label: '取消',
                        action: () => closeModal(),
                        cls: 'btn-secondary'
                    }]);
                } else {
                    showModal('病房满员', '病房已满，可以申请转科或加急腾床。', [{
                        label: '加急腾床',
                        action: () => showUrgentWardVacate(p)
                    }, {
                        label: '申请转科',
                        action: () => transferPatientOut(p),
                        cls: 'btn-secondary'
                    }, {
                        label: '取消',
                        action: () => closeModal(),
                        cls: 'btn-secondary'
                    }]);
                }
                return;
            }
            if (!freeWard) {
                // 已在病房的患者保持原有转科流程。
                showModal('病房满员', '病房已满，可以申请转科或加急腾床。', [{
                    label: '申请转科',
                    action: () => transferPatientOut(p),
                    cls: 'btn-secondary'
                }, { label: '取消', action: () => closeModal(), cls: 'btn-secondary' }]);
                return;
            }
            movePatientToWard(p, freeWard);
        }

        function openFullChart(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p) return;
            const caseData = p.caseData;
            const chart = caseData.formalChart || {};
            const defaultType = p.slotKey?.startsWith('wd-') ? 'admission' : 'outpatient';
            const commonFields = [
                ['chiefComplaintFormal', '主诉'],
                ['presentIllness', '现病史'],
                ['pastHistory', '既往史'],
                ['allergyHistory', '过敏史']
            ];
            const admissionExtraAfterAllergy = [
                ['personalHistory', '个人史'],
                ['maritalObstetricHistory', p.sex === 'female' ? '婚育史/月经史' : '婚育史'],
                ['familyHistory', '家族史']
            ];
            const afterAllergy = [
                ['physicalExam', '体格检查']
            ];
            const admissionExam = [['specialtyExam', '专科情况']];
            const ending = [
                ['auxExamsOnArrival', '辅助检查'],
                ['preArrivalImpression', '初步诊断（接诊前印象）'],
                ['arrivalPlanNote', '处理意见'],
                ['recordSignedBy', '医师签名']
            ];

            function renderChart(type, body) {
                const fields = [];
                fields.push(['__visitTime', '就诊时间'], ['__deptLabel', '科别']);
                if (type === 'admission') fields.push(['demographics', '一般项目']);
                fields.push(...commonFields);
                if (type === 'admission') fields.push(...admissionExtraAfterAllergy);
                fields.push(...afterAllergy);
                if (type === 'admission') fields.push(...admissionExam);
                fields.push(...ending);
                let html = `<div class="chart-type-switch" role="group" aria-label="病历类型">
                    <button data-chart-type="outpatient" class="${type === 'outpatient' ? 'selected' : ''}">门急诊</button>
                    <button data-chart-type="admission" class="${type === 'admission' ? 'selected' : ''}">入院记录</button>
                </div>`;
                fields.forEach(([key, label]) => {
                    let value = key === '__visitTime' ? formatTime(p.visitMinutes ?? gameState.gameMinutes) :
                        key === '__deptLabel' ? getDeptName(caseData.department || gameState.department) :
                        chart[key];
                    if (!value && key === 'demographics') {
                        value = `${p.sex === 'female' ? '女' : '男'}，年龄 ${p.age} 岁；病史由本人或家属陈述。`;
                    }
                    if (!value) return;
                    html += `<section class="chart-section"><h3>${label}</h3><p>${escapeHtml(value)}</p></section>`;
                });
                const supplements = [];
                if (p.hasSeenPhysicalExam) supplements.push(`本次查体：${caseData.physicalExam || '已完成查体'}`);
                if (p.examsDone.length) {
                    supplements.push(`已回报检查：${p.examsDone.map(e => `${e.displayName}：${e.result}`).join('；')}`);
                }
                if (p.diagnosisId) {
                    const diagnosis = caseData.diagnosisOptions.find(d => d.id === p.diagnosisId);
                    supplements.push(`值班医师诊断：${diagnosis ? diagnosis.label : p.diagnosisId}`);
                }
                html += `<section class="chart-supplement"><h3>本次就诊补充</h3>
                    ${supplements.length ? supplements.map(text => `<p>${escapeHtml(text)}</p>`).join('') : '<p>暂无补充记录。</p>'}
                </section>
                ${chart.sourceNote ? `<p class="chart-source">资料来源：${escapeHtml(chart.sourceNote)}</p>` : ''}
                <p class="chart-disclaimer">虚构教学病例 · 非真实诊疗建议</p>`;
                body.innerHTML = html;
                body.querySelectorAll('[data-chart-type]').forEach(button => {
                    button.addEventListener('click', () => renderChart(button.dataset.chartType, body));
                });
                applyStaggerEntrance(body, '.chart-section', 8);
            }

            const title = `完整病历 · ${p.name} · ${getSlotLabel(p.slotKey)}`;
            showModalHTML(`
                <div class="modal-header"><h2>${escapeHtml(title)}</h2>
                  <button class="modal-close" id="modalClose" aria-label="关闭病历">×</button></div>
                <div class="modal-body" id="fullChartBody"></div>
                <div class="modal-actions"><button class="btn-secondary" id="fullChartClose">关闭</button></div>
            `);
            renderChart(defaultType, document.getElementById('fullChartBody'));
            document.getElementById('fullChartClose').addEventListener('click', closeModal);
            document.getElementById('modalClose').addEventListener('click', closeModal);
        }
