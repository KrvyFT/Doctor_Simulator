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
            if (typeof audioEngine !== 'undefined' && typeof audioEngine.syncMusicState === 'function') {
                audioEngine.syncMusicState();
            }
        }

        function showModalHTML(html, options = {}) {
            const container = document.getElementById('modalContainer');
            if (!container) return;
            const panelClass = options && options.panelClass ? ` ${options.panelClass}` : '';
            container.innerHTML = `<div class="modal-backdrop" id="modalBackdrop"><div class="modal-panel${panelClass}" role="dialog" aria-modal="true">${html}</div></div>`;
            document.getElementById('modalBackdrop').addEventListener('click', event => {
                if (event.target.id === 'modalBackdrop') closeModal();
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), ':scope > *', 8);
            document.getElementById('modalClose')?.focus();
            if (typeof audioEngine !== 'undefined' && typeof audioEngine.syncMusicState === 'function') {
                audioEngine.syncMusicState();
            }
        }

        function closeModal() {
            const container = document.getElementById('modalContainer');
            if (container) container.innerHTML = '';
            if (typeof onTutorialModalClosed === 'function') {
                onTutorialModalClosed();
            }
            if (typeof audioEngine !== 'undefined' && typeof audioEngine.syncMusicState === 'function') {
                audioEngine.syncMusicState();
            }
        }

        function isClinicalHintActive(kind = '') {
            if (gameState.settings && gameState.settings.hintsEnabled) return true;
            if (typeof isTutorialTempHintActive === 'function' && isTutorialTempHintActive(kind)) {
                return true;
            }
            return false;
        }

        function getRecommendedExamIdsForHint(caseData) {
            if (!caseData || !Array.isArray(caseData.exams)) return [];
            const explicit = caseData.exams.filter(e => e && e.recommended === true && e.id).map(e => e.id);
            if (explicit.length > 0) return explicit;
            return caseData.exams.filter(e => e && e.recommended !== false && e.id).map(e => e.id);
        }

        function closeAbbrevPopover() {
            const container = document.getElementById('abbrevPopoverContainer');
            if (container) container.innerHTML = '';
        }

        function getDeduplicatedChecksForPatient(patient, recIds) {
            const caseExamIds = new Set((patient?.caseData?.exams || []).map(e => e && e.id).filter(Boolean));
            const doneIds = new Set((patient?.examsDone || []).map(e => e && e.id).filter(Boolean));
            const recSet = new Set(recIds || []);
            const groupsByName = new Map();
            CHECKS.forEach(chk => {
                const key = chk.displayName || chk.id;
                if (!groupsByName.has(key)) groupsByName.set(key, []);
                groupsByName.get(key).push(chk);
            });
            const uniqueList = [];
            groupsByName.forEach(group => {
                const preferred =
                    group.find(c => recSet.has(c.id)) ||
                    group.find(c => caseExamIds.has(c.id)) ||
                    group.find(c => doneIds.has(c.id)) ||
                    group[0];
                const aliasIds = group.map(c => c.id);
                const isRec = aliasIds.some(id => recSet.has(id));
                const isDone = aliasIds.some(id => doneIds.has(id));
                uniqueList.push({ chk: preferred, aliasIds, isRec, isDone });
            });
            return uniqueList;
        }

        function normalizeExamText(text) {
            return text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
        }

        function matchesExam(fields, query) {
            // Match ordered fragments such as “肾超” without requiring adjacent characters.
            return fields.some(field => {
                let offset = 0;
                for (const char of query) {
                    const index = field.indexOf(char, offset);
                    if (index < 0) return false;
                    offset = index + 1;
                }
                return true;
            });
        }

        function getExamGroups(patient, showHint) {
            const checks = getDeduplicatedChecksForPatient(patient, getRecommendedExamIdsForHint(patient.caseData));
            const cases = getCasePool(gameState.department);
            for (const entry of checks) {
                const { chk, aliasIds } = entry;
                // Count each case once even if it references multiple IDs for the same test.
                entry.frequency = cases.filter(c => c.exams?.some(e => aliasIds.includes(e.id))).length;
                entry.fields = [chk.displayName, chk.pinyinInitials || '', ...aliasIds].map(normalizeExamText);
                entry.minutes = getActionMinutes(chk.timeCost);
            }
            checks.sort((a, b) => (showHint && Number(b.isRec) - Number(a.isRec)) || b.frequency - a.frequency);
            return [
                { title: getDeptName(gameState.department) + '常见检查', items: checks.filter(e => e.frequency >= 2) },
                { title: '其他一般检查', items: checks.filter(e => e.frequency < 2) }
            ];
        }

        function openExamModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery || p.status !== 'active') return;
            const showHint = isClinicalHintActive('exam');
            const groups = getExamGroups(p, showHint);
            const checks = groups.flatMap(g => g.items);
            const remaining = checks.filter(e => e.isRec && !e.isDone).length;
            const selected = new Set();
            const hint = showHint ? `<div class="modal-hint-banner">${gameState.settings.hintsEnabled ? '临床提示' : '教学指引'} · ${remaining ? '还有 ' + remaining + ' 项推荐检查，已在各组内标出。' : '当前没有待做的推荐检查。'}</div>` : '';
            if (typeof notifyTutorialAction === 'function') notifyTutorialAction('exam_modal_open');
            showModalHTML(`
                <div class="modal-header"><h2>开具检查 · ${escapeHtml(p.name)}</h2>
                    <button class="modal-close" id="modalClose" aria-label="关闭">×</button></div>
                <input type="search" class="pharmacy-search" id="examSearch" aria-label="搜索检查"
                    placeholder="搜索检查名称、英文缩写或拼音首字母" autocomplete="off">
                <div class="modal-body" id="examList">${hint}
                    ${groups.map(group => `<section class="exam-group">
                        <h3>${escapeHtml(group.title)}</h3>
                        <div class="exam-grid">${group.items.map(entry => {
                            const { chk, isDone, minutes } = entry;
                            const marked = showHint && entry.isRec && !isDone;
                            return `<button class="short-list-option ${marked ? 'hint-highlight' : ''}"
                                data-exam-id="${chk.id}" aria-pressed="false" ${isDone ? 'disabled' : ''}>
                                <span>${escapeHtml(chk.displayName)}</span>
                                <span class="option-right-tags">${marked ? '<span class="hint-badge">提示</span>' : ''}
                                    ${isDone ? '已做' : minutes + ' 分钟'}</span>
                            </button>`;
                        }).join('')}</div>
                    </section>`).join('')}
                    <p id="examEmpty" hidden>没有匹配的检查，试试更短的关键词。</p>
                </div>
                <div class="modal-actions">
                    <button class="btn-ghost" id="examClose">取消</button>
                    <button class="btn-primary" id="examConfirm" disabled aria-live="polite">确认开具 · 0 项 · 0 分钟</button>
                </div>`, { panelClass: 'exam-panel' });
            const list = document.getElementById('examList');
            const search = document.getElementById('examSearch');
            const confirm = document.getElementById('examConfirm');
            const buttons = list.querySelectorAll('[data-exam-id]');
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('examClose').addEventListener('click', closeModal);
            buttons.forEach((button, index) => {
                const entry = checks[index];
                button.addEventListener('click', () => {
                    if (selected.has(entry)) selected.delete(entry);
                    else selected.add(entry);
                    button.classList.toggle('selected', selected.has(entry));
                    button.setAttribute('aria-pressed', String(selected.has(entry)));
                    const minutes = [...selected].reduce((sum, item) => sum + item.minutes, 0);
                    confirm.disabled = !selected.size;
                    confirm.textContent = `确认开具 · ${selected.size} 项 · ${minutes} 分钟`;
                });
            });
            search.addEventListener('input', () => {
                const query = normalizeExamText(search.value);
                buttons.forEach((button, index) => {
                    button.hidden = !matchesExam(checks[index].fields, query);
                });
                list.querySelectorAll('.exam-group').forEach(group => {
                    group.hidden = !group.querySelector('button:not([hidden])');
                });
                document.getElementById('examEmpty').hidden = !!list.querySelector('button:not([hidden])');
                list.scrollTop = 0;
            });
            confirm.addEventListener('click', () => {
                if (!selected.size || p.status !== 'active' || p.inSurgery) return;
                if (typeof notifyTutorialAction === 'function') notifyTutorialAction('exam_submitted');
                closeModal();
                submitExams(p, selected);
            });
        }

        function submitExams(p, selected) {
            const completed = [];
            // Advance in selection order so rounding, patient progression and handoff
            // follow the same rules as ordering each test separately.
            for (const { chk, aliasIds } of selected) {
                if (gameState.screen !== 'game' || p.status !== 'active' || p.inSurgery) break;
                if (p.examsDone.some(e => aliasIds.includes(e.id))) continue;
                const exam = p.caseData.exams?.find(e => aliasIds.includes(e.id));
                p.examsDone.push({ id: exam?.id || chk.id, displayName: chk.displayName,
                    result: exam?.result ?? '检查结果已回报（示例）', timeCost: chk.timeCost });
                completed.push(chk.displayName);
                advanceTime(chk.timeCost, 'exam');
                if (gameState.screen !== 'game') return;
                const fp = p.caseData.faceProgression;
                const cp = p.caseData.complexityProgression;
                if (fp && p.examsDone.length > 2 && cp?.[0] && p.complexity > cp[0]) {
                    p.complexity = Math.max(-100, cp[0]);
                    p.faceId = fp[1] || fp[0];
                }
            }
            if (!completed.length) return;
            const summary = completed.length === 1 ? completed[0] : completed.length + ' 项检查';
            pushNotification('lab', p.uid, p.slotKey, summary + ' 结果已回' +
                (completed.length < selected.size ? '，其余检查已停止' : ''));
            saveGame();
            renderHUD();
        }

        function openDiagnosisModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery) return;
            const showHint = isClinicalHintActive('diagnosis');
            const isTempTutorialHint = !gameState.settings.hintsEnabled && showHint;
            const opts = getDiagnosisOptionsForDifficulty(p.caseData, gameState.difficulty);
            const correctOpt = opts.find(o => o.correct);
            const crossDeptHint = correctOpt && correctOpt.primaryDept && correctOpt.primaryDept !== gameState.department
                ? `（主责科室为${getDeptPrimaryName(correctOpt.primaryDept)}，确诊后建议申请会诊）`
                : '';
            const hintBannerHtml = showHint
                ? `<div class="modal-hint-banner">${isTempTutorialHint ? '教学指引：' : '临床提示：'}已标出符合当前病历与检查线索的诊断方向${crossDeptHint}。</div>`
                : '';
            let html = `<div class="modal-header"><h2>诊断 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">${hintBannerHtml}`;
            opts.forEach(o => {
                const isRightHint = showHint && o.correct;
                html += `<div class="diag-option ${isRightHint ? 'hint-highlight' : ''}" data-diag-id="${o.id}" style="cursor:pointer;">
          <input type="radio" name="diag" value="${o.id}" ${p.diagnosisId===o.id?'checked':''}>
          <span>${o.label}</span>
          <span style="font-size:11px;color:var(--muted);">${getDeptPrimaryName(o.primaryDept)}</span>
          ${isRightHint ? '<span class="hint-badge">提示</span>' : ''}
        </div>`;
            });
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="diagClose">取消</button><button class="btn-primary" id="diagConfirm">确认诊断</button></div>`;
            if (typeof notifyTutorialAction === 'function') notifyTutorialAction('diag_modal_open');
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
                if (diagOpt && !diagOpt.correct && typeof audioEngine !== 'undefined' && typeof audioEngine.triggerErrorMusic === 'function') {
                    audioEngine.triggerErrorMusic();
                }
                recordEncyclopediaEntry(p);
                if (typeof notifyTutorialAction === 'function') notifyTutorialAction('diag_submitted');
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
            const noIndicationHint = gameState.settings.hintsEnabled && !plan.hasSurgicalIndication
                ? '<div class="modal-hint-banner">临床提示：当前病例无手术指征，建议点击「取消」，优先采用药物/内科对症治疗。</div>'
                : '';

            let html = `<div class="modal-header"><h2>预约手术 · ${escapeHtml(p.name)}</h2>
        <button class="modal-close" id="modalClose" aria-label="关闭">×</button></div>
        <div class="modal-body">
          ${repeatWarning}
          ${noIndicationHint}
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
            const showHint = isClinicalHintActive('consult');
            const correctDept = diag.primaryDept;
            let targetDepts = DEPARTMENTS.filter(d => d.id !== gameState.department);
            if (showHint) {
                targetDepts = [...targetDepts].sort((a, b) => Number(b.id === correctDept) - Number(a.id === correctDept));
            }
            const consultHintHtml = showHint
                ? `<div class="modal-hint-banner">临床提示：当前诊断主责科室为<strong>${escapeHtml(getDeptName(correctDept))}</strong>，已为您置顶标出。</div>`
                : '';
            let html = `<div class="modal-header"><h2>会诊申请 · ${p.name}</h2>
        <button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">${consultHintHtml}<p>选择会诊科室：</p>`;
            targetDepts.forEach(d => {
                const isTarget = showHint && d.id === correctDept;
                html += `<div class="short-list-option ${isTarget ? 'hint-highlight' : ''}" data-dept-id="${d.id}" style="cursor:pointer;">
          <span>${d.name}</span>
          ${isTarget ? '<span class="hint-badge">提示</span>' : ''}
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
                        if (typeof audioEngine !== 'undefined' && typeof audioEngine.triggerErrorMusic === 'function') {
                            audioEngine.triggerErrorMusic();
                        }
                    }
                    closeModal();
                    advanceTime(timeCost, 'consult');
                    renderHUD();
                });
            });
        }

        function renderSelectionCheckMarkup() {
            return `<span class="check-indicator select-check-badge" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none">
                <path class="select-check-path" d="M3.2 8.4L6.5 11.6L12.8 4.8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path>
              </svg>
            </span>`;
        }

        function triggerOptionSelectMotion(el, isSelected) {
            if (!el || !el.classList) return;
            el.classList.remove('is-just-selected', 'is-just-deselected');
            void el.offsetWidth;
            const cls = isSelected ? 'is-just-selected' : 'is-just-deselected';
            el.classList.add(cls);
            clearTimeout(el._selectMotionTimer);
            el._selectMotionTimer = setTimeout(() => {
                el.classList.remove('is-just-selected', 'is-just-deselected');
            }, isSelected ? 340 : 200);
        }

        function updateConfirmCountButton(btnId, baseLabel, count, animateBadge = false) {
            const btn = document.getElementById(btnId);
            if (!btn) return;
            const safeCount = Math.max(0, Number(count) || 0);
            btn.innerHTML = safeCount > 0
                ? `<span class="confirm-btn-text">${baseLabel}</span><span class="confirm-count-badge" aria-label="已选 ${safeCount} 项">${safeCount}</span>`
                : `<span class="confirm-btn-text">${baseLabel}</span>`;
            if (animateBadge && safeCount > 0) {
                const badge = btn.querySelector('.confirm-count-badge');
                if (badge) {
                    badge.classList.remove('is-bumping');
                    void badge.offsetWidth;
                    badge.classList.add('is-bumping');
                }
            }
        }

        function openDrugModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery || GameScoring.isTreatmentResolved(p)) return;
            const isEasyMode = gameState.difficulty === 'easy' || gameState.difficulty === 'normal';
            if (isEasyMode) {
                const showHint = isClinicalHintActive('drug');
                let choices = getShortDrugChoices(p.caseData);
                if (showHint) {
                    choices = [...choices].sort((a, b) => Number(b.quality === 'correct') - Number(a.quality === 'correct'));
                }
                const deferredHint = showHint && isDeferredCareCase(p.caseData)
                    ? '<div class="modal-hint-banner">临床提示：本病例需暂缓用药，建议完善检查并请专科评估。</div>'
                    : '';
                let html = `<div class="modal-header"><h2>用药 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">${deferredHint}<p style="font-size:12px;color:var(--muted);margin-bottom:6px;">可多选</p>`;
                choices.forEach(c => {
                    const selected = p.drugsUsed.includes(c.id);
                    const isRight = showHint && c.quality === 'correct';
                    html += `<div class="short-list-option treatment-choice-card ${selected?'selected':''} ${isRight?'hint-highlight':''}" data-drug-choice="${c.id}" role="checkbox" aria-checked="${selected ? 'true' : 'false'}" tabindex="0">
            ${renderSelectionCheckMarkup()}
            <span class="choice-label-text">${c.label}</span>
            ${isRight?'<span class="hint-badge">提示</span>':''}
          </div>`;
                });
                html +=
                    `</div><div class="modal-actions"><button class="btn-secondary" id="drugClose">取消</button><button class="btn-primary confirm-count-btn" id="drugConfirm">开立</button></div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('drugClose').addEventListener('click', closeModal);
                let selectedDrugs = [...p.drugsUsed];
                updateConfirmCountButton('drugConfirm', '开立', selectedDrugs.length, false);
                document.querySelectorAll('[data-drug-choice]').forEach(el => {
                    const toggleDrugChoice = () => {
                        const id = el.dataset.drugChoice;
                        const willSelect = !selectedDrugs.includes(id);
                        if (willSelect) {
                            selectedDrugs.push(id);
                        } else {
                            selectedDrugs = selectedDrugs.filter(d => d !== id);
                        }
                        el.classList.toggle('selected', willSelect);
                        el.setAttribute('aria-checked', willSelect ? 'true' : 'false');
                        triggerOptionSelectMotion(el, willSelect);
                        if (typeof audioEngine !== 'undefined' && typeof audioEngine.selectOption === 'function') {
                            audioEngine.selectOption(willSelect);
                        }
                        updateConfirmCountButton('drugConfirm', '开立', selectedDrugs.length, true);
                    };
                    el.addEventListener('click', toggleDrugChoice);
                    el.addEventListener('keydown', e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleDrugChoice();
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
                const showHint = isClinicalHintActive('drug');
                const deferred = isDeferredCareCase(p.caseData);
                const pharmHintHtml = showHint
                    ? `<div class="modal-hint-banner">临床提示：${deferred ? '本病例建议暂不开药，点击下方标亮按钮完善评估。' : '已自动将推荐药物置顶并标出，可直接勾选开立。'}</div>`
                    : '';
                let html = `<div class="modal-header"><h2>药房 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">
            ${pharmHintHtml}
            <input type="text" class="pharmacy-search" id="pharmSearch" placeholder="药名 / 拼音首字母 / 类别">
            <div class="category-chips" id="catChips">
              <button class="category-chip active" data-cat="">全部</button>`;
                categories.forEach(c => {
                    html += `<button class="category-chip" data-cat="${c}">${c}</button>`;
                });
                html += `</div><div class="pharmacy-list" id="pharmList"></div>
          </div><div class="modal-actions">
            ${deferred ? `<button class="btn-secondary ${showHint ? 'hint-highlight' : ''}" id="drugNoTreatment">暂不开药，完善检查并请专科评估${showHint ? ' <span class="hint-badge">提示</span>' : ''}</button>` : ''}
            <button class="btn-secondary" id="drugClose">取消</button><button class="btn-primary confirm-count-btn" id="drugConfirm">开立</button>
          </div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('drugClose').addEventListener('click', closeModal);
                const pharmList = document.getElementById('pharmList');
                updateConfirmCountButton('drugConfirm', '开立', selectedDrugs.length, false);

                function renderPharmList(animateEnter = true) {
                    const correctIds = p.caseData.correctDrugIds || [];
                    let drugs = DRUGS.filter(d => {
                        const q = searchQuery.toLowerCase();
                        const matchQ = !q || d.displayName.toLowerCase().includes(q) || (d
                            .pinyinInitials || '').toLowerCase().includes(q) || (d.category || '')
                            .toLowerCase().includes(q) || (d.tags || []).some(t => t.toLowerCase()
                            .includes(q));
                        const matchC = !activeCategory || d.category === activeCategory;
                        return matchQ && matchC;
                    });
                    if (showHint && correctIds.length > 0) {
                        drugs = [...drugs].sort((a, b) => Number(correctIds.includes(b.id)) - Number(correctIds.includes(a.id)));
                    }
                    let listHtml = '';
                    if (drugs.length === 0) {
                        listHtml = '<div class="empty-state">无匹配，试试拼音首字母或切换类别</div>';
                    } else {
                        drugs.forEach(d => {
                            const sel = selectedDrugs.includes(d.id);
                            const isCorrect = correctIds.includes(d.id);
                            listHtml += `<div class="pharmacy-row ${sel?'selected':''} ${showHint&&isCorrect?'hint-highlight':''}" data-drug-id="${d.id}" role="checkbox" aria-checked="${sel ? 'true' : 'false'}" tabindex="0">
                ${renderSelectionCheckMarkup()}
                <span class="drug-name">${d.displayName}</span>
                <span class="drug-indication">${d.indication}</span>
                <span class="drug-cat">${d.category}</span>
                ${showHint&&isCorrect?'<span class="hint-badge">提示</span>':''}
              </div>`;
                        });
                    }
                    pharmList.innerHTML = listHtml;
                    pharmList.querySelectorAll('[data-drug-id]').forEach(el => {
                        const toggleDrugRow = () => {
                            const id = el.dataset.drugId;
                            const willSelect = !selectedDrugs.includes(id);
                            if (willSelect) {
                                selectedDrugs.push(id);
                            } else {
                                selectedDrugs = selectedDrugs.filter(d => d !== id);
                            }
                            el.classList.toggle('selected', willSelect);
                            el.setAttribute('aria-checked', willSelect ? 'true' : 'false');
                            triggerOptionSelectMotion(el, willSelect);
                            if (typeof audioEngine !== 'undefined' && typeof audioEngine.selectOption === 'function') {
                                audioEngine.selectOption(willSelect);
                            }
                            updateConfirmCountButton('drugConfirm', '开立', selectedDrugs.length, true);
                        };
                        el.addEventListener('click', toggleDrugRow);
                        el.addEventListener('keydown', e => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleDrugRow();
                            }
                        });
                    });
                    if (animateEnter) {
                        applyStaggerEntrance(pharmList, '.pharmacy-row', 8);
                    }
                }
                document.getElementById('pharmSearch').addEventListener('input', (e) => {
                    searchQuery = e.target.value.trim();
                    renderPharmList(false);
                });
                document.querySelectorAll('#catChips .category-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        document.querySelectorAll('#catChips .category-chip').forEach(c => c
                            .classList.remove('active'));
                        chip.classList.add('active');
                        activeCategory = chip.dataset.cat;
                        renderPharmList(true);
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
                renderPharmList(true);
            }
        }

        function openDeviceModal(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery || GameScoring.isTreatmentResolved(p)) return;
            const isEasyMode = gameState.difficulty === 'easy' || gameState.difficulty === 'normal';
            if (isEasyMode) {
                const showHint = isClinicalHintActive('device');
                let choices = getShortDeviceChoices(p.caseData);
                if (showHint) {
                    choices = [...choices].sort((a, b) => Number(b.quality === 'correct') - Number(a.quality === 'correct'));
                }
                const devHintBanner = showHint && (p.caseData.correctDeviceIds || []).length === 0
                    ? '<div class="modal-hint-banner">临床提示：本病例无必须使用的仪器治疗，如无需要可点击取消。</div>'
                    : '';
                let html = `<div class="modal-header"><h2>仪器 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">${devHintBanner}<p style="font-size:12px;color:var(--muted);margin-bottom:6px;">可多选</p>`;
                choices.forEach(c => {
                    const selected = p.devicesUsed.includes(c.id);
                    const isRight = showHint && c.quality === 'correct';
                    html += `<div class="short-list-option treatment-choice-card ${selected?'selected':''} ${isRight?'hint-highlight':''}" data-device-choice="${c.id}" role="checkbox" aria-checked="${selected ? 'true' : 'false'}" tabindex="0">
            ${renderSelectionCheckMarkup()}
            <span class="choice-label-text">${c.label}</span>
            ${isRight?'<span class="hint-badge">提示</span>':''}
          </div>`;
                });
                html +=
                    `</div><div class="modal-actions"><button class="btn-secondary" id="devClose">取消</button><button class="btn-primary confirm-count-btn" id="devConfirm">使用</button></div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('devClose').addEventListener('click', closeModal);
                let selectedDevs = [...p.devicesUsed];
                updateConfirmCountButton('devConfirm', '使用', selectedDevs.length, false);
                document.querySelectorAll('[data-device-choice]').forEach(el => {
                    const toggleDeviceChoice = () => {
                        const id = el.dataset.deviceChoice;
                        const willSelect = !selectedDevs.includes(id);
                        if (willSelect) {
                            selectedDevs.push(id);
                        } else {
                            selectedDevs = selectedDevs.filter(d => d !== id);
                        }
                        el.classList.toggle('selected', willSelect);
                        el.setAttribute('aria-checked', willSelect ? 'true' : 'false');
                        triggerOptionSelectMotion(el, willSelect);
                        if (typeof audioEngine !== 'undefined' && typeof audioEngine.selectOption === 'function') {
                            audioEngine.selectOption(willSelect);
                        }
                        updateConfirmCountButton('devConfirm', '使用', selectedDevs.length, true);
                    };
                    el.addEventListener('click', toggleDeviceChoice);
                    el.addEventListener('keydown', e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleDeviceChoice();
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
                const showHint = isClinicalHintActive('device');
                const deferred = isDeferredCareCase(p.caseData);
                const correctDevIds = p.caseData.correctDeviceIds || [];
                const devHintHtml = showHint
                    ? `<div class="modal-hint-banner">临床提示：${correctDevIds.length > 0 ? '已自动将推荐仪器置顶并标出，可直接勾选使用。' : (deferred ? '本病例建议暂缓治疗，完善检查并请专科评估。' : '本病例暂无必用仪器治疗。')}</div>`
                    : '';
                let html = `<div class="modal-header"><h2>设备科 · ${p.name}</h2>
          <button class="modal-close" id="modalClose">×</button></div>
          <div class="modal-body">
            ${devHintHtml}
            <input type="text" class="pharmacy-search" id="devSearch" placeholder="仪器名 / 拼音首字母 / 类别">
            <div class="category-chips" id="devChips">
              <button class="category-chip active" data-cat="">全部</button>`;
                categories.forEach(c => {
                    html += `<button class="category-chip" data-cat="${c}">${c}</button>`;
                });
                html += `</div><div class="pharmacy-list" id="devList"></div>
          </div><div class="modal-actions">
            ${deferred ? `<button class="btn-secondary ${showHint ? 'hint-highlight' : ''}" id="devNoTreatment">暂不开药，完善检查并请专科评估${showHint ? ' <span class="hint-badge">提示</span>' : ''}</button>` : ''}
            <button class="btn-secondary" id="devClose">取消</button><button class="btn-primary confirm-count-btn" id="devConfirm">使用</button>
          </div>`;
                showModalHTML(html);
                document.getElementById('modalClose').addEventListener('click', closeModal);
                document.getElementById('devClose').addEventListener('click', closeModal);
                const devList = document.getElementById('devList');
                updateConfirmCountButton('devConfirm', '使用', selectedDevs.length, false);

                function renderDevList(animateEnter = true) {
                    let devs = DEVICES.filter(d => {
                        const q = searchQuery.toLowerCase();
                        const matchQ = !q || d.displayName.toLowerCase().includes(q) || (d
                            .pinyinInitials || '').toLowerCase().includes(q) || (d.category || '')
                            .toLowerCase().includes(q);
                        const matchC = !activeCategory || d.category === activeCategory;
                        return matchQ && matchC;
                    });
                    if (showHint && correctDevIds.length > 0) {
                        devs = [...devs].sort((a, b) => Number(correctDevIds.includes(b.id)) - Number(correctDevIds.includes(a.id)));
                    }
                    let listHtml = '';
                    if (devs.length === 0) {
                        listHtml = '<div class="empty-state">无匹配</div>';
                    } else {
                        devs.forEach(d => {
                            const sel = selectedDevs.includes(d.id);
                            const isCorrect = correctDevIds.includes(d.id);
                            listHtml += `<div class="pharmacy-row ${sel?'selected':''} ${showHint&&isCorrect?'hint-highlight':''}" data-dev-id="${d.id}" role="checkbox" aria-checked="${sel ? 'true' : 'false'}" tabindex="0">
                ${renderSelectionCheckMarkup()}
                <span class="drug-name">${d.displayName}</span>
                <span class="drug-indication">${d.purpose}</span>
                <span class="drug-cat">${d.timeCost} 分钟</span>
                ${showHint&&isCorrect?'<span class="hint-badge">提示</span>':''}
              </div>`;
                        });
                    }
                    devList.innerHTML = listHtml;
                    devList.querySelectorAll('[data-dev-id]').forEach(el => {
                        const toggleDevRow = () => {
                            const id = el.dataset.devId;
                            const willSelect = !selectedDevs.includes(id);
                            if (willSelect) {
                                selectedDevs.push(id);
                            } else {
                                selectedDevs = selectedDevs.filter(d => d !== id);
                            }
                            el.classList.toggle('selected', willSelect);
                            el.setAttribute('aria-checked', willSelect ? 'true' : 'false');
                            triggerOptionSelectMotion(el, willSelect);
                            if (typeof audioEngine !== 'undefined' && typeof audioEngine.selectOption === 'function') {
                                audioEngine.selectOption(willSelect);
                            }
                            updateConfirmCountButton('devConfirm', '使用', selectedDevs.length, true);
                        };
                        el.addEventListener('click', toggleDevRow);
                        el.addEventListener('keydown', e => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                toggleDevRow();
                            }
                        });
                    });
                    if (animateEnter) {
                        applyStaggerEntrance(devList, '.pharmacy-row', 8);
                    }
                }
                document.getElementById('devSearch').addEventListener('input', (e) => {
                    searchQuery = e.target.value.trim();
                    renderDevList(false);
                });
                document.querySelectorAll('#devChips .category-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        document.querySelectorAll('#devChips .category-chip').forEach(c => c
                            .classList.remove('active'));
                        chip.classList.add('active');
                        activeCategory = chip.dataset.cat;
                        renderDevList(true);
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
                renderDevList(true);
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
                    if (typeof audioEngine !== 'undefined' && typeof audioEngine.triggerErrorMusic === 'function') {
                        audioEngine.triggerErrorMusic();
                    }
                }
            }
            p.drugsUsed = [];
            p.devicesUsed = [];
            p.drugsConfirmed = false;
            p.devicesConfirmed = false;
            return p.treatOutcome;
        }
