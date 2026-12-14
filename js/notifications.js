        function pushNotification(type, patientId, slotKey, text, meta = null) {
            const patient = gameState.patients.find(p => p.uid === patientId);
            const name = patient ? patient.name : '未知患者';
            const notif = {
                id: 'notif_' + Date.now() + '_' + Math.random(),
                type,
                patientId,
                slotKey,
                name,
                text,
                meta,
                time: formatTime(gameState.gameMinutes),
                createdAt: Date.now(),
                autoDismiss: true,
                extracted: false
            };
            gameState.notifications.unshift(notif);
            if (gameState.notifications.length > 6) {
                gameState.notifications = gameState.notifications.slice(0, 6);
            }
            renderNotifications();
            audioEngine.notification(type);
            scheduleNotifDismiss(notif.id);
        }

        function scheduleNotifDismiss(notifId) {
            const notif = gameState.notifications.find(n => n.id === notifId);
            if (!notif) return;
            let delay = (gameState.settings.notifAutoDismissSec || 8) * 1000;
            if (notif.type === 'change' || notif.type === 'finish_diag' || notif.type === 'surgery_ok' || notif.type === 'surgery_warn') {
                delay = Math.max(delay, 12000);
            } else if (notif.type === 'return_urgent') {
                delay = Math.max(delay, 15000);
            }
            setTimeout(() => {
                const n = gameState.notifications.find(nn => nn.id === notifId);
                if (n && !n.extracted && gameState.screen === 'game') {
                    dismissNotification(notifId, false);
                }
            }, delay);
        }

        function dismissNotification(notifId, jumpToPatient) {
            const idx = gameState.notifications.findIndex(n => n.id === notifId);
            if (idx === -1) return;
            const notif = gameState.notifications[idx];
            gameState.notifications.splice(idx, 1);
            if (gameState.extractedNotifId === notifId) {
                gameState.extractedNotifId = null;
            }
            if (jumpToPatient && notif.patientId) {
                selectPatient(notif.patientId, notif.slotKey);
            }
            renderNotifications();
            renderHUD();
            if (gameState.screen === 'game') saveGame();
        }

        function renderNotifications() {
            const container = document.getElementById('notifStack');
            if (!container) return;
            const band = typeof container.closest === 'function' ? container.closest('.notification-band') : null;
            const ordered = [
                ...gameState.notifications.filter(n => n.type === 'return_urgent'),
                ...gameState.notifications.filter(n => n.type !== 'return_urgent')
            ];
            const visible = ordered.slice(0, 3);
            const extra = ordered.length - 3;
            if (band && band.classList) {
                band.classList.toggle('has-notifications', visible.length > 0);
            }
            let html = '';
            visible.forEach((n, idx) => {
                const isExtracted = gameState.extractedNotifId === n.id;
                let extraClass = '';
                if (idx === 1 && !gameState.extractedNotifId) extraClass = 'notif-stack-1';
                if (idx === 2 && !gameState.extractedNotifId) extraClass = 'notif-stack-2';
                if (isExtracted) extraClass = 'extracted';
                if (n.type === 'return_urgent') extraClass += ' notif-urgent';
                if (n.type === 'finish_diag') extraClass += ' notif-finish';
                if (n.type === 'surgery_warn') extraClass += ' notif-urgent';

                let iconColor = {
                    admit: 'var(--notif-admit)',
                    change: 'var(--notif-change)',
                    followup: 'var(--notif-followup)',
                    lab: 'var(--notif-lab)',
                    finish_diag: 'var(--active)',
                    return_urgent: 'var(--danger)',
                    surgery_sched: '#2563EB',
                    surgery_ok: 'var(--ok)',
                    surgery_warn: 'var(--danger)'
                }[n.type] || 'var(--muted)';
                if (n.type === 'finish_diag' && n.meta?.report?.gradeLevel) {
                    const gradeColorMap = {
                        excellent: 'var(--ok)',
                        good: 'var(--ok)',
                        pass: 'var(--active)',
                        warn: 'var(--warn)',
                        danger: 'var(--danger)'
                    };
                    iconColor = gradeColorMap[n.meta.report.gradeLevel] || iconColor;
                }

                const tagName = {
                    admit: '新患者入院',
                    change: '患者情况变化',
                    followup: '患者复诊',
                    lab: '检查完毕',
                    finish_diag: '诊断结束',
                    return_urgent: '病情恶化返院',
                    surgery_sched: '已预约手术',
                    surgery_ok: '手术完成',
                    surgery_warn: '手术完成 · 异常'
                }[n.type] || n.type;
                const iconChar = {
                    admit: '入',
                    change: '变',
                    followup: '诊',
                    lab: '检',
                    finish_diag: '结',
                    return_urgent: '返',
                    surgery_sched: '术',
                    surgery_ok: '术',
                    surgery_warn: '术'
                }[n.type] || '信';

                let nameLine = `${escapeHtml(n.name)} · ${escapeHtml(getSlotLabel(n.slotKey))}`;
                let bodyText = escapeHtml(n.text);
                if (n.type === 'finish_diag' && n.meta?.report) {
                    const rep = n.meta.report;
                    nameLine = `${escapeHtml(n.name)} · 诊断完整性 ${rep.totalScore}分（${escapeHtml(rep.grade)}）`;
                    const rSign = rep.ratingDelta > 0 ? '+' : '';
                    const sSign = rep.scoreDelta > 0 ? '+' : '';
                    bodyText = `已出院 · 当班 ${rSign}${rep.ratingDelta} / 总分 ${sSign}${rep.scoreDelta} · 点击查看明细`;
                } else if (n.type === 'return_urgent') {
                    const slotText = n.slotKey === 'waiting' ? '候诊队列' : getSlotLabel(n.slotKey);
                    nameLine = `${escapeHtml(n.name)} · ${escapeHtml(slotText)}`;
                    bodyText = `${escapeHtml(n.text)} · 点击立即查看`;
                }

                const tagClass = n.type === 'return_urgent' ? 'notif-tag notif-tag-urgent' : 'notif-tag';
                html += `<div class="notification-card ${extraClass}" data-notif-id="${escapeHtml(n.id)}" data-notif-type="${escapeHtml(n.type)}" style="cursor:pointer;">
          <div class="notif-icon" style="background:${iconColor};font-size:14px;">${iconChar}</div>
          <div class="notif-body">
            <span class="${tagClass}" style="${n.type === 'return_urgent' ? '' : 'color:' + iconColor + ';'}">${tagName}</span>
            <div class="notif-name">${nameLine}</div>
            <div class="notif-text">${bodyText}</div>
          </div>
          <div class="notif-time">${escapeHtml(n.time)}</div>
        </div>`;
            });
            if (extra > 0) {
                html += `<div class="notif-more-badge">+${extra}</div>`;
            }
            container.innerHTML = html;
            // bind click
            container.querySelectorAll('.notification-card').forEach(el => {
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const nid = el.dataset.notifId;
                    handleNotifClick(nid);
                });
            });
        }

        function handleNotifClick(notifId) {
            const notif = gameState.notifications.find(n => n.id === notifId);
            if (!notif) return;
            if (notif.type === 'finish_diag') {
                const report = notif.meta?.report ||
                    gameState.patients.find(p => p.uid === notif.patientId)?.lastCompletenessReport;
                dismissNotification(notifId, false);
                if (report) {
                    openCompletenessDetailModal(report);
                }
                return;
            }
            if (notif.type === 'return_urgent' || notif.type === 'surgery_ok' || notif.type === 'surgery_warn') {
                dismissNotification(notifId, true);
                return;
            }
            if (gameState.extractedNotifId === notifId) {
                // second click: jump and remove
                dismissNotification(notifId, true);
            } else {
                // first click: extract
                if (gameState.extractedNotifId) {
                    const old = gameState.notifications.find(n => n.id === gameState.extractedNotifId);
                    if (old) old.extracted = false;
                }
                notif.extracted = true;
                gameState.extractedNotifId = notifId;
                renderNotifications();
            }
        }

        // ========== ENCYCLOPEDIA ==========
