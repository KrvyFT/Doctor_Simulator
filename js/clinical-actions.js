        function showModal(title, bodyText, buttons) {
            const container = document.getElementById('modalContainer');
            if (!container) return;
            let btnsHtml = '';
            if (buttons) {
                buttons.forEach(b => {
                    btnsHtml +=
                        `<button class="${b.cls || 'btn-primary'}" data-modal-action="${b.label}">${b.label}</button>`;
                });
            }
            container.innerHTML = `<div class="modal-backdrop" id="modalBackdrop">
        <div class="modal-panel" role="dialog" aria-modal="true">
          <div class="modal-header"><h2>${title}</h2><button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body"><p>${bodyText}</p></div>
          <div class="modal-actions">${btnsHtml}</div>
        </div>
      </div>`;
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.querySelectorAll('[data-modal-action]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const label = btn.dataset.modalAction;
                    const b = buttons?.find(bb => bb.label === label);
                    if (b) b.action();
                });
            });
            document.getElementById('modalBackdrop').addEventListener('click', event => {
                if (event.target.id === 'modalBackdrop') closeModal();
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), ':scope > *', 8);
            document.getElementById('modalClose')?.focus();
        }

        function showModalHTML(html) {
            const container = document.getElementById('modalContainer');
            if (!container) return;
            container.innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal-panel" role="dialog" aria-modal="true">${html}</div></div>`;
            document.getElementById('modalBackdrop').addEventListener('click', event => {
                if (event.target.id === 'modalBackdrop') closeModal();
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), ':scope > *', 8);
            document.getElementById('modalClose')?.focus();
        }

        function closeModal() {
            const container = document.getElementById('modalContainer');
            if (container) container.innerHTML = '';
        }

        function closeAbbrevPopover() {
            const container = document.getElementById('abbrevPopoverContainer');
            if (container) container.innerHTML = '';
        }

        function openExamModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery) return;
            let html = `<div class="modal-header"><h2>开具检查 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">`;
            CHECKS.forEach(chk => {
                const done = p.examsDone.find(e => e.id === chk.id);
                html += `<div class="short-list-option" data-exam-id="${chk.id}" style="cursor:pointer;">
          <span>${chk.displayName}（${chk.timeCost} 分钟）</span>
          ${done?'<span style="color:var(--ok);">已做</span>':''}
        </div>`;
            });
            html += `</div><div class="modal-actions"><button class="btn-secondary" id="examClose">关闭</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('examClose').addEventListener('click', closeModal);
            document.querySelectorAll('[data-exam-id]').forEach(el => {
                el.addEventListener('click', () => {
                    const examId = el.dataset.examId;
                    if (p.examsDone.find(e => e.id === examId)) return;
                    const chk = CHECKS.find(c => c.id === examId);
                    const caseExam = p.caseData.exams?.find(ce => ce.id === examId);
                    const resultText = caseExam ? caseExam.result : '检查结果已回报（示例）';
                    p.examsDone.push({ id: examId, displayName: chk.displayName, result: resultText,
                        timeCost: chk.timeCost });
                    closeModal();
                    advanceTime(chk.timeCost, 'exam');
                    pushNotification('lab', p.uid, p.slotKey, chk.displayName + ' 结果已回');
                    if (gameState.screen === 'game') saveGame();
                    // Update label/complexity if relevant
                    if (p.caseData.faceProgression && p.examsDone.length > 2) {
                        const fp = p.caseData.faceProgression;
                        const cp = p.caseData.complexityProgression;
                        if (cp && cp[0] && p.complexity > cp[0]) {
                            p.complexity = Math.max(-100, cp[0]);
                            p.faceId = fp[1] || fp[0];
                        }
                    }
                    renderHUD();
                });
            });
        }

        function openDiagnosisModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery) return;
            const opts = getDiagnosisOptionsForDifficulty(p.caseData, gameState.difficulty);
            let html = `<div class="modal-header"><h2>诊断 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">`;
            opts.forEach(o => {
                html += `<div class="diag-option" data-diag-id="${o.id}" style="cursor:pointer;">
          <input type="radio" name="diag" value="${o.id}" ${p.diagnosisId===o.id?'checked':''}>
          <span>${o.label}</span>
          <span style="font-size:11px;color:var(--muted);">${getDeptPrimaryName(o.primaryDept)}</span>
          ${gameState.settings.hintsEnabled&&o.correct?'<span class="hint-badge">提示</span>':''}
        </div>`;
            });
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="diagClose">取消</button><button class="btn-primary" id="diagConfirm">确认诊断</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('diagClose').addEventListener('click', closeModal);
            document.querySelectorAll('.diag-option').forEach(el => {
                el.addEventListener('click', () => {
                    document.querySelectorAll('.diag-option').forEach(d => d.classList.remove(
                        'selected'));
                    el.classList.add('selected');
                    el.querySelector('input').checked = true;
                });
            });
            document.getElementById('diagConfirm').addEventListener('click', () => {
                const selected = document.querySelector('input[name="diag"]:checked');
                if (!selected) return;
                const diagId = selected.value;
                const diagOpt = p.caseData.diagnosisOptions.find(o => o.id === diagId);
                GameScoring.applyDiagnosisResult(
                    p,
                    gameState,
                    diagId,
                    diagOpt ? diagOpt.correct : false
                );
                recordEncyclopediaEntry(p);
                closeModal();
                advanceTime(5, 'diagnosis');
                updateConsultButtonState(p);
                renderHUD();
            });
        }

        function updateConsultButtonState(p) {
            const btnConsult = document.getElementById('btnConsult');
            if (!btnConsult) return;
            if (!p || p.inSurgery) {
                btnConsult.disabled = true;
                btnConsult.title = p?.inSurgery ? '患者正在手术中' : '请先给出诊断';
                return;
            }
            if (!p.diagnosisId) {
                btnConsult.disabled = true;
                btnConsult.title = '请先给出诊断';
                return;
            }
            const diag = p.caseData.diagnosisOptions.find(o => o.id === p.diagnosisId);
            if (!diag || diag.primaryDept === gameState.department) {
                btnConsult.disabled = true;
                btnConsult.title = '该诊断属本科诊疗范围，无需会诊';
            } else {
                btnConsult.disabled = false;
                btnConsult.title = '超出本科范围，可申请会诊';
            }
        }

        function getSurgeryEligibility(p) {
            if (!p || p.status !== 'active') return { allowed: false, reason: 'inactive' };
            if (p.inSurgery) return { allowed: false, reason: 'in_surgery' };
            const inWard = Boolean(p.slotKey && p.slotKey.startsWith('wd-'));
            if (inWard || p.critical) {
                return { allowed: true, reason: 'ok' };
            }
            return { allowed: false, reason: 'needs_admission' };
        }

        function openSurgeryModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.status !== 'active') return;
            const eligibility = getSurgeryEligibility(p);
            if (!eligibility.allowed) {
                if (eligibility.reason === 'needs_admission') {
                    showModal(
                        '需先收治入院',
                        '门诊患者需先收治入院，再安排手术。',
                        [
                            {
                                label: '去收治入院',
                                action: () => {
                                    closeModal();
                                    handleTransfer(p.uid);
                                }
                            },
                            {
                                label: '知道了',
                                action: () => closeModal(),
                                cls: 'btn-secondary'
                            }
                        ]
                    );
                }
                return;
            }

            const plan = getSurgeryChoicesForCase(p.caseData);
            const choices = plan.choices || [];
            if (!choices.length) return;

            const repeatWarning = p.surgeryResolved
                ? '<div class="surgery-repeat-warn">提示：该患者已完成对症手术，再次预约手术将按重复手术扣分（-30 分）。</div>'
                : '';

            let html = `<div class="modal-header"><h2>预约手术 · ${escapeHtml(p.name)}</h2>
        <button class="modal-close" id="modalClose" aria-label="关闭">×</button></div>
        <div class="modal-body">
          ${repeatWarning}
          <p class="surgery-modal-hint">请结合当前病情在以下 3 个术式中选择一项（术前准备约 10 分钟，术后返回原床位）：</p>
          <div class="surgery-option-list">`;

            choices.forEach((choice) => {
                const showHint = Boolean(gameState.settings.hintsEnabled && choice.correct);
                html += `<div class="diag-option surgery-option ${showHint ? 'hint-highlight' : ''}" data-surgery-id="${escapeHtml(choice.id)}" style="cursor:pointer;">
            <input type="radio" name="surgeryChoice" value="${escapeHtml(choice.id)}">
            <div class="surgery-option-content">
              <div class="surgery-option-head">
                <span class="surgery-option-name">${escapeHtml(choice.displayName)}</span>
                <span class="surgery-option-time">约 ${choice.durationMin} 分钟</span>
                ${showHint ? '<span class="hint-badge">提示</span>' : ''}
              </div>
              <div class="surgery-option-desc">${escapeHtml(choice.description)}</div>
            </div>
          </div>`;
            });

            html += `</div></div>
        <div class="modal-actions">
          <button class="btn-secondary" id="surgeryCancel">取消</button>
          <button class="btn-primary" id="surgeryConfirm" disabled>确认预约</button>
        </div>`;

            showModalHTML(html);
            document.getElementById('modalClose')?.addEventListener('click', closeModal);
            document.getElementById('surgeryCancel')?.addEventListener('click', closeModal);

            const confirmBtn = document.getElementById('surgeryConfirm');
            let selectedId = null;
            document.querySelectorAll('.surgery-option').forEach(el => {
                el.addEventListener('click', () => {
                    document.querySelectorAll('.surgery-option').forEach(item => item.classList.remove('selected'));
                    el.classList.add('selected');
                    const radio = el.querySelector('input[type="radio"]');
                    if (radio) radio.checked = true;
                    selectedId = el.dataset.surgeryId;
                    if (confirmBtn) confirmBtn.disabled = false;
                });
            });

            confirmBtn?.addEventListener('click', () => {
                if (!selectedId) return;
                const chosen = choices.find(c => c.id === selectedId);
                if (!chosen) return;
                closeModal();
                schedulePatientSurgery(p.uid, chosen, plan.hasSurgicalIndication);
            });
        }

        function openConsultModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery) return;
            if (!p.diagnosisId) return;
            const diag = p.caseData.diagnosisOptions.find(o => o.id === p.diagnosisId);
            if (!diag || diag.primaryDept === gameState.department) return;
            const targetDepts = DEPARTMENTS.filter(d => d.id !== gameState.department);
            let html = `<div class="modal-header"><h2>会诊申请 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body"><p>选择会诊科室：</p>`;
            targetDepts.forEach(d => {
                html += `<div class="short-list-option" data-dept-id="${d.id}" style="cursor:pointer;">
          <span>${d.name}</span>
        </div>`;
            });
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="consultClose">取消</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('consultClose').addEventListener('click', closeModal);
            document.querySelectorAll('[data-dept-id]').forEach(el => {
                el.addEventListener('click', () => {
                    const deptId = el.dataset.deptId;
                    const correctDept = diag.primaryDept;
                    const timeCost = gameState.shiftType === 'night' ? 25 : 20;
                    if (deptId === correctDept) {
                        gameState.successfulConsults++;
                        p.consultCompleted = true;
                        p.stabilized = p.stabilized || true;
                        pushNotification('followup', p.uid, p.slotKey, '会诊成功：' + getDeptName(deptId));
                    } else {
                        gameState.wrongTreatments++;
                        pushNotification('change', p.uid, p.slotKey, '该科室无法处理此问题');
                    }
                    closeModal();
                    advanceTime(timeCost, 'consult');
                    renderHUD();
                });
            });
        }

        function openDrugModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery || GameScoring.isTreatmentResolved(p)) return;
            const isEasyMode = gameState.difficulty === 'easy' || gameState.difficulty === 'normal';
            if (isEasyMode) {
                const choices = getShortDrugChoices(p.caseData);
                let html = `<div class="modal-header"><h2>用药 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body"><p style="font-size:12px;color:var(--muted);">可多选</p>`;
                choices.forEach(c => {
                    const selected = p.drugsUsed.includes(c.id);
                    html += `<div class="short-list-option ${selected?'selected':''} ${gameState.settings.hintsEnabled&&c.quality==='correct'?'hint-highlight':''}" data-drug-choice="${c.id}" style="cursor:pointer;">
            <span>${c.label}</span>
            ${gameState.settings.hintsEnabled&&c.quality==='correct'?'<span class="hint-badge">提示</span>':''}
          </div>`;
                });
                html +=
                    `</div><div class="modal-actions"><button class="btn-secondary" id="drugClose">取消</button><button class="btn-primary" id="drugConfirm">开立</button></div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('drugClose').addEventListener('click', closeModal);
                let selectedDrugs = [...p.drugsUsed];
                document.querySelectorAll('[data-drug-choice]').forEach(el => {
                    el.addEventListener('click', () => {
                        const id = el.dataset.drugChoice;
                        if (selectedDrugs.includes(id)) {
                            selectedDrugs = selectedDrugs.filter(d => d !== id);
                            el.classList.remove('selected');
                        } else {
                            selectedDrugs.push(id);
                            el.classList.add('selected');
                        }
                    });
                });
                document.getElementById('drugConfirm').addEventListener('click', () => {
                    p.drugsUsed = selectedDrugs;
                    p.drugsConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(5, 'treatment');
                    renderHUD();
                });
            } else {
                // pharmacy search
                let searchQuery = '';
                let activeCategory = '';
                let selectedDrugs = [...p.drugsUsed];
                const categories = [...new Set(DRUGS.map(d => d.category))];
                let html = `<div class="modal-header"><h2>药房 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">
            <input type="text" class="pharmacy-search" id="pharmSearch" placeholder="药名 / 拼音首字母 / 类别">
            <div class="category-chips" id="catChips">
              <button class="category-chip active" data-cat="">全部</button>`;
                categories.forEach(c => {
                    html += `<button class="category-chip" data-cat="${c}">${c}</button>`;
                });
                html += `</div><div class="pharmacy-list" id="pharmList"></div>
          </div><div class="modal-actions">
            ${isDeferredCareCase(p.caseData)?'<button class="btn-secondary" id="drugNoTreatment">暂不开药，完善检查并请专科评估</button>':''}
            <button class="btn-secondary" id="drugClose">取消</button><button class="btn-primary" id="drugConfirm">开立</button>
          </div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('drugClose').addEventListener('click', closeModal);
                const pharmList = document.getElementById('pharmList');

                function renderPharmList() {
                    let drugs = DRUGS.filter(d => {
                        const q = searchQuery.toLowerCase();
                        const matchQ = !q || d.displayName.toLowerCase().includes(q) || (d
                            .pinyinInitials || '').toLowerCase().includes(q) || (d.category || '')
                            .toLowerCase().includes(q) || (d.tags || []).some(t => t.toLowerCase()
                            .includes(q));
                        const matchC = !activeCategory || d.category === activeCategory;
                        return matchQ && matchC;
                    });
                    let listHtml = '';
                    if (drugs.length === 0) {
                        listHtml = '<div class="empty-state">无匹配，试试拼音首字母或切换类别</div>';
                    } else {
                        drugs.forEach(d => {
                            const sel = selectedDrugs.includes(d.id);
                            const isCorrect = (p.caseData.correctDrugIds || []).includes(d.id);
                            listHtml += `<div class="pharmacy-row ${sel?'selected':''} ${gameState.settings.hintsEnabled&&isCorrect?'hint-highlight':''}" data-drug-id="${d.id}" style="cursor:pointer;">
                <span class="check-indicator">${sel?'✓':''}</span>
                <span class="drug-name">${d.displayName}</span>
                <span class="drug-indication">${d.indication}</span>
                <span class="drug-cat">${d.category}</span>
                ${gameState.settings.hintsEnabled&&isCorrect?'<span class="hint-badge">提示</span>':''}
              </div>`;
                        });
                    }
                    pharmList.innerHTML = listHtml;
                    pharmList.querySelectorAll('[data-drug-id]').forEach(el => {
                        el.addEventListener('click', () => {
                            const id = el.dataset.drugId;
                            if (selectedDrugs.includes(id)) {
                                selectedDrugs = selectedDrugs.filter(d => d !== id);
                            } else {
                                selectedDrugs.push(id);
                            }
                            renderPharmList();
                        });
                    });
                    applyStaggerEntrance(pharmList, '.pharmacy-row', 8);
                }
                document.getElementById('pharmSearch').addEventListener('input', (e) => {
                    searchQuery = e.target.value.trim();
                    renderPharmList();
                });
                document.querySelectorAll('#catChips .category-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        document.querySelectorAll('#catChips .category-chip').forEach(c => c
                            .classList.remove('active'));
                        chip.classList.add('active');
                        activeCategory = chip.dataset.cat;
                        renderPharmList();
                    });
                });
                document.getElementById('drugConfirm').addEventListener('click', () => {
                    p.drugsUsed = selectedDrugs;
                    p.drugsConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                document.getElementById('drugNoTreatment')?.addEventListener('click', () => {
                    p.drugsUsed = ['no_drug'];
                    p.drugsConfirmed = true;
                    p.devicesUsed = [];
                    p.devicesConfirmed = true;
                    closeModal();
                    evaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                renderPharmList();
            }
        }

        function openDeviceModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery || GameScoring.isTreatmentResolved(p)) return;
            const isEasyMode = gameState.difficulty === 'easy' || gameState.difficulty === 'normal';
            if (isEasyMode) {
                const choices = getShortDeviceChoices(p.caseData);
                let html = `<div class="modal-header"><h2>仪器 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body"><p style="font-size:12px;color:var(--muted);">可多选</p>`;
                choices.forEach(c => {
                    const selected = p.devicesUsed.includes(c.id);
                    html += `<div class="short-list-option ${selected?'selected':''} ${gameState.settings.hintsEnabled&&c.quality==='correct'?'hint-highlight':''}" data-device-choice="${c.id}" style="cursor:pointer;">
            <span>${c.label}</span>
            ${gameState.settings.hintsEnabled&&c.quality==='correct'?'<span class="hint-badge">提示</span>':''}
          </div>`;
                });
                html +=
                    `</div><div class="modal-actions"><button class="btn-secondary" id="devClose">取消</button><button class="btn-primary" id="devConfirm">使用</button></div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('devClose').addEventListener('click', closeModal);
                let selectedDevs = [...p.devicesUsed];
                document.querySelectorAll('[data-device-choice]').forEach(el => {
                    el.addEventListener('click', () => {
                        const id = el.dataset.deviceChoice;
                        if (selectedDevs.includes(id)) {
                            selectedDevs = selectedDevs.filter(d => d !== id);
                            el.classList.remove('selected');
                        } else {
                            selectedDevs.push(id);
                            el.classList.add('selected');
                        }
                    });
                });
                document.getElementById('devConfirm').addEventListener('click', () => {
                    p.devicesUsed = selectedDevs;
                    p.devicesConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
            } else {
                let searchQuery = '';
                let activeCategory = '';
                let selectedDevs = [...p.devicesUsed];
                const categories = [...new Set(DEVICES.map(d => d.category))];
                let html = `<div class="modal-header"><h2>设备科 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">
            <input type="text" class="pharmacy-search" id="devSearch" placeholder="仪器名 / 拼音首字母 / 类别">
            <div class="category-chips" id="devChips">
              <button class="category-chip active" data-cat="">全部</button>`;
                categories.forEach(c => {
                    html += `<button class="category-chip" data-cat="${c}">${c}</button>`;
                });
                html += `</div><div class="pharmacy-list" id="devList"></div>
          </div><div class="modal-actions">
            ${isDeferredCareCase(p.caseData)?'<button class="btn-secondary" id="devNoTreatment">暂不开药，完善检查并请专科评估</button>':''}
            <button class="btn-secondary" id="devClose">取消</button><button class="btn-primary" id="devConfirm">使用</button>
          </div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('devClose').addEventListener('click', closeModal);
                const devList = document.getElementById('devList');

                function renderDevList() {
                    let devs = DEVICES.filter(d => {
                        const q = searchQuery.toLowerCase();
                        const matchQ = !q || d.displayName.toLowerCase().includes(q) || (d
                            .pinyinInitials || '').toLowerCase().includes(q) || (d.category || '')
                            .toLowerCase().includes(q);
                        const matchC = !activeCategory || d.category === activeCategory;
                        return matchQ && matchC;
                    });
                    let listHtml = '';
                    if (devs.length === 0) {
                        listHtml = '<div class="empty-state">无匹配</div>';
                    } else {
                        devs.forEach(d => {
                            const sel = selectedDevs.includes(d.id);
                            const isCorrect = (p.caseData.correctDeviceIds || []).includes(d.id);
                            listHtml += `<div class="pharmacy-row ${sel?'selected':''}" data-dev-id="${d.id}" style="cursor:pointer;">
                <span class="check-indicator">${sel?'✓':''}</span>
                <span class="drug-name">${d.displayName}</span>
                <span class="drug-indication">${d.purpose}</span>
                <span class="drug-cat">${d.timeCost} 分钟</span>
                ${gameState.settings.hintsEnabled&&isCorrect?'<span class="hint-badge">提示</span>':''}
              </div>`;
                        });
                    }
                    devList.innerHTML = listHtml;
                    devList.querySelectorAll('[data-dev-id]').forEach(el => {
                        el.addEventListener('click', () => {
                            const id = el.dataset.devId;
                            if (selectedDevs.includes(id)) {
                                selectedDevs = selectedDevs.filter(d => d !== id);
                            } else {
                                selectedDevs.push(id);
                            }
                            renderDevList();
                        });
                    });
                    applyStaggerEntrance(devList, '.pharmacy-row', 8);
                }
                document.getElementById('devSearch').addEventListener('input', (e) => {
                    searchQuery = e.target.value.trim();
                    renderDevList();
                });
                document.querySelectorAll('#devChips .category-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        document.querySelectorAll('#devChips .category-chip').forEach(c => c
                            .classList.remove('active'));
                        chip.classList.add('active');
                        activeCategory = chip.dataset.cat;
                        renderDevList();
                    });
                });
                document.getElementById('devConfirm').addEventListener('click', () => {
                    p.devicesUsed = selectedDevs;
                    p.devicesConfirmed = true;
                    closeModal();
                    tryEvaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                document.getElementById('devNoTreatment')?.addEventListener('click', () => {
                    p.drugsUsed = ['no_drug'];
                    p.drugsConfirmed = true;
                    p.devicesUsed = [];
                    p.devicesConfirmed = true;
                    closeModal();
                    evaluateTreatment(p);
                    advanceTime(10, 'treatment');
                    renderHUD();
                });
                renderDevList();
            }
        }

        function shouldEvaluateTreatment(p) {
            const hasCorrectDrugs = (p.caseData.correctDrugIds || []).length > 0;
            const hasCorrectDevices = (p.caseData.correctDeviceIds || []).length > 0;
            if (hasCorrectDrugs && hasCorrectDevices) {
                return !!(p.drugsConfirmed && p.devicesConfirmed);
            }
            if (hasCorrectDrugs) return !!p.drugsConfirmed;
            if (hasCorrectDevices) return !!p.devicesConfirmed;
            return p.drugsUsed.includes('no_drug');
        }

        function tryEvaluateTreatment(p) {
            if (!shouldEvaluateTreatment(p)) return null;
            return evaluateTreatment(p);
        }

        function evaluateTreatment(p) {
            if (GameScoring.isTreatmentResolved(p)) return p.treatOutcome;
            const correctDrugIds = p.caseData.correctDrugIds || [];
            const correctDeviceIds = p.caseData.correctDeviceIds || [];
            const decoyDrugIds = p.caseData.decoyDrugIds || [];
            const allDrugsCorrect = correctDrugIds.every(id => p.drugsUsed.includes(id)) ||
                (correctDrugIds.length === 0 &&
                    (!isDeferredCareCase(p.caseData) || p.drugsUsed.includes('no_drug')));
            const allDevicesCorrect = correctDeviceIds.every(id => p.devicesUsed.includes(id)) ||
                correctDeviceIds.length === 0;
            const hasHarmful = p.drugsUsed.some(id => decoyDrugIds.includes(id) || id === 'no_drug' && correctDrugIds
                .length > 0);
            const correctBase = allDrugsCorrect && allDevicesCorrect;
            if (correctBase) {
                GameScoring.recordTreatmentSuccess(p, gameState);
                if (p.critical) {
                    if (!p.stabilized) gameState.stabilizedCriticals++;
                    p.stabilized = true;
                    p.deathCountdown = null;
                } else if (p.canBecomeCritical) {
                    p.criticalPrevented = true;
                    p.stabilized = true;
                }
                p.treatOutcome = 'improved';
                // count harmful extras
                let harmfulCount = 0;
                p.drugsUsed.forEach(did => {
                    if (decoyDrugIds.includes(did)) {
                        gameState.harmfulExtras++;
                        harmfulCount++;
                    }
                });
                p.devicesUsed.forEach(did => {
                    if ((p.caseData.decoyDeviceIds || []).includes(did)) {
                        gameState.harmfulExtras++;
                        harmfulCount++;
                    }
                });
                // suboptimal extras
                const suboptimalDrugs = p.drugsUsed.filter(did => !correctDrugIds.includes(did) && !decoyDrugIds
                    .includes(did) && did !== 'no_drug');
                gameState.suboptimalExtras += suboptimalDrugs.length;
                p.lastTreatmentHarmfulCount = harmfulCount;
                p.lastTreatmentSuboptimalCount = suboptimalDrugs.length;
                // reduce complexity
                p.complexity = Math.min(p.complexity || 0, p.complexity + 20);
                p.severityTier = Math.max(0, p.severityTier - 1);
            } else {
                // check if all correct selected but extra harmful
                const allCorrectSelected = correctDrugIds.every(id => p.drugsUsed.includes(id)) && correctDeviceIds
                    .every(id => p.devicesUsed.includes(id));
                if (allCorrectSelected) {
                    GameScoring.recordTreatmentSuccess(p, gameState);
                    p.treatOutcome = 'stable';
                    let harmfulCount = 0;
                    p.drugsUsed.forEach(did => {
                        if (decoyDrugIds.includes(did)) {
                            gameState.harmfulExtras++;
                            harmfulCount++;
                        }
                    });
                    p.lastTreatmentHarmfulCount = harmfulCount;
                    p.lastTreatmentSuboptimalCount = 0;
                    p.complexity = Math.max(-100, p.complexity + 5);
                } else {
                    gameState.wrongTreatments++;
                    p.treatOutcome = 'worsened';
                    p.severityTier = Math.min(5, p.severityTier + 1);
                    p.complexity = Math.max(-100, p.complexity - 12);
                    if (p.critical) {
                        p.deathCountdown = Math.min(p.deathCountdown || getDeathCountdown(gameState.difficulty),
                            Math.max(5, (p.deathCountdown || getDeathCountdown(gameState.difficulty)) - 20));
                    }
                }
            }
            p.drugsUsed = [];
            p.devicesUsed = [];
            p.drugsConfirmed = false;
            p.devicesConfirmed = false;
            return p.treatOutcome;
        }
