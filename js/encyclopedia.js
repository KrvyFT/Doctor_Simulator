        function getBaseCaseId(patientOrCase) {
            if (!patientOrCase) return '';
            if (patientOrCase.baseCaseId) return patientOrCase.baseCaseId;
            if (patientOrCase.caseData?.baseCaseId) return patientOrCase.caseData.baseCaseId;
            if (patientOrCase.caseData?.id) return patientOrCase.caseData.id.split('__')[0];
            if (patientOrCase.caseId) return patientOrCase.caseId.split('__')[0];
            if (patientOrCase.id) return patientOrCase.id.split('__')[0];
            return '';
        }

        function recordEncyclopediaEntry(patient) {
            const baseCaseId = getBaseCaseId(patient);
            if (!baseCaseId) return;
            const caseData = patient.caseData;
            const variantId = patient.caseId || caseData.id;
            const correctDiagnosis = getCorrectDiagnosisText(caseData);
            const correctTreatment = getCorrectTreatmentText(caseData);
            let entry = gameState.encyclopedia[baseCaseId];
            if (!entry) {
                entry = { seenVariantIds: [], records: [] };
                gameState.encyclopedia[baseCaseId] = entry;
            }
            if (!entry.seenVariantIds.includes(variantId)) {
                entry.seenVariantIds.push(variantId);
            }
            const latest = entry.records[entry.records.length - 1];
            const isSame = latest &&
                latest.correctDiagnosis === correctDiagnosis &&
                latest.correctTreatment === correctTreatment;
            if (!latest) {
                entry.records.push({ kind: 'initial', correctDiagnosis, correctTreatment });
            } else if (patient.isFollowup && !isSame) {
                entry.records = [
                    {
                        kind: 'previous',
                        correctDiagnosis: latest.correctDiagnosis,
                        correctTreatment: latest.correctTreatment,
                        variantId: latest.variantId || variantId
                    },
                    { kind: 'followup', correctDiagnosis, correctTreatment, variantId }
                ];
            } else if (!patient.isFollowup && !isSame) {
                entry.records.push({ kind: 'initial', correctDiagnosis, correctTreatment, variantId });
            }
            saveGame();
        }

        function getCaseForEncyclopediaEntry(entryId) {
            return getCaseById(entryId) || getCaseById(String(entryId).split('__')[0]);
        }

        function getVariantLabel(variantId, baseCaseId) {
            if (variantId === baseCaseId) return '原病例';
            const match = String(variantId).match(/__v(\d+)$/);
            return match ? '变体 ' + match[1] : '变体';
        }

        function openEncyclopediaEntry(baseCaseId) {
            const entry = gameState.encyclopedia[baseCaseId];
            if (!entry) return;
            const variants = entry.seenVariantIds.length ? entry.seenVariantIds : [baseCaseId];
            let activeVariant = variants[0];

            function renderEntry(modalBody) {
                const caseData = getCaseForEncyclopediaEntry(activeVariant);
                if (!caseData) {
                    modalBody.innerHTML = '<div class="empty-state">病例资料已不可用。</div>';
                    return;
                }
                let html = `<div class="variant-switch">`;
                variants.forEach(id => {
                    html += `<button class="${id === activeVariant ? 'selected' : ''}" data-variant-id="${escapeHtml(id)}">${escapeHtml(getVariantLabel(id, baseCaseId))}</button>`;
                });
                html += `</div><div class="narrative-title">${escapeHtml(caseData.title)}</div>
                    <p style="font-size:12px;color:var(--muted);margin-bottom:8px;">${getDeptName(caseData.department)} · ${escapeHtml(caseData.sex === 'female' ? '女性' : '男性')} · ${caseData.ageRange?.[0] ?? ''}–${caseData.ageRange?.[1] ?? ''} 岁</p>
                    <div class="info-block"><h4>主诉</h4><p>${escapeHtml(caseData.formalChart?.chiefComplaintFormal || caseData.chiefComplaint || caseData.title)}</p></div>
                    <div class="info-block"><h4>门诊摘要</h4><p>${escapeHtml(caseData.medicalRecord || '')}</p></div>
                    <h3 style="font-size:14px;margin:14px 0 4px;">正确诊疗记录</h3>`;
                entry.records.forEach(record => {
                    const label = record.kind === 'followup' ? '复诊' :
                        record.kind === 'previous' ? '上次' : '初次';
                    html += `<div class="encyclopedia-record">
                        <h4>${label}</h4>
                        <p><strong>正确诊断：</strong>${escapeHtml(record.correctDiagnosis)}</p>
                        <p><strong>正确处置：</strong>${escapeHtml(record.correctTreatment)}</p>
                    </div>`;
                });
                modalBody.innerHTML = html;
                modalBody.querySelectorAll('[data-variant-id]').forEach(button => {
                    button.addEventListener('click', () => {
                        activeVariant = button.dataset.variantId;
                        renderEntry(modalBody);
                    });
                });
                applyStaggerEntrance(modalBody, '.info-block, .encyclopedia-record, .variant-switch', 8);
            }

            showModalHTML(`
                <div class="modal-header"><h2>图鉴详情 · ${escapeHtml(getCaseForEncyclopediaEntry(baseCaseId)?.title || '病例')}</h2>
                  <button class="modal-close" id="modalClose">×</button></div>
                <div class="modal-body" id="encyclopediaDetailBody"></div>
                <div class="modal-actions"><button class="btn-secondary" id="encyclopediaClose">关闭</button></div>
            `);
            renderEntry(document.getElementById('encyclopediaDetailBody'));
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('encyclopediaClose').addEventListener('click', closeModal);
        }

        function renderEncyclopediaScreen() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const entries = Object.entries(gameState.encyclopedia || {});
            let content = '';
            if (entries.length === 0) {
                content = '<div class="empty-state">还没有收录病例。给出诊断后才会收录。</div>';
            } else {
                content = '<div class="encyclopedia-groups">';
                DEPARTMENTS.forEach(dept => {
                    const cases = entries
                        .map(([baseId, entry]) => ({ baseId, entry, caseData: getCaseForEncyclopediaEntry(baseId) }))
                        .filter(item => item.caseData && item.caseData.department === dept.id);
                    if (!cases.length) return;
                    content += `<section class="encyclopedia-group"><h3>${dept.name}</h3>`;
                    cases.forEach(item => {
                        content += `<button class="encyclopedia-entry" data-encyclopedia-id="${escapeHtml(item.baseId)}">
                            ${escapeHtml(item.caseData.title)}
                            <span style="display:block;color:var(--muted);font-size:11px;">已见 ${item.entry.seenVariantIds.length} 个版本 · ${item.entry.records.length} 条诊疗记录</span>
                        </button>`;
                    });
                    content += '</section>';
                });
                content += '</div>';
            }
            container.innerHTML = `
                <div class="menu-screen sub-screen">
                    <h2 class="screen-sticky-title">图鉴</h2>
                    <p class="subtitle">只读资料 · 给出诊断后才会收录</p>
                    ${content}
                    <div class="screen-footer-actions">
                        <button class="btn-secondary" id="btnEncyclopediaBack">返回主菜单</button>
                    </div>
                </div>`;
            document.getElementById('btnEncyclopediaBack').addEventListener('click', () => {
                if (typeof transitionToScreen === 'function') {
                    transitionToScreen('menu', 'back');
                } else {
                    gameState.screen = 'menu';
                    renderScreen();
                }
            });
            container.querySelectorAll('[data-encyclopedia-id]').forEach(button => {
                button.addEventListener('click', () => openEncyclopediaEntry(button.dataset.encyclopediaId));
            });
            applyStaggerEntrance(container, '.encyclopedia-group, .empty-state', 8);
        }

        // ========== RATING ==========
