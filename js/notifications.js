        function pushNotification(type, patientId, slotKey, text) {
            const patient = gameState.patients.find(p => p.uid === patientId);
            const name = patient ? patient.name : '未知患者';
            const slotLabel = slotKey ? getSlotLabel(slotKey) : '';
            const notif = {
                id: 'notif_' + Date.now() + '_' + Math.random(),
                type,
                patientId,
                slotKey,
                name,
                text,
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
            if (notif.type === 'change') {
                delay = Math.max(delay, 12000);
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
            const visible = gameState.notifications.slice(0, 3);
            const extra = gameState.notifications.length - 3;
            let html = '';
            visible.forEach((n, idx) => {
                const isExtracted = gameState.extractedNotifId === n.id;
                let extraClass = '';
                if (idx === 1 && !gameState.extractedNotifId) extraClass = 'notif-stack-1';
                if (idx === 2 && !gameState.extractedNotifId) extraClass = 'notif-stack-2';
                if (isExtracted) extraClass = 'extracted';
                const iconColor = { admit: 'var(--notif-admit)', change: 'var(--notif-change)',
                    followup: 'var(--notif-followup)', lab: 'var(--notif-lab)' } [n.type] || 'var(--muted)';
                const tagName = { admit: '新患者入院', change: '患者情况变化', followup: '患者复诊', lab: '检查完毕' } [
                    n.type
                ] || n.type;
                const iconChar = { admit: '入', change: '变', followup: '诊', lab: '检' } [n.type] || '信';
                html += `<div class="notification-card ${extraClass}" data-notif-id="${n.id}" style="cursor:pointer;">
          <div class="notif-icon" style="background:${iconColor};font-size:14px;">${iconChar}</div>
          <div class="notif-body">
            <span class="notif-tag" style="color:${iconColor};">${tagName}</span>
            <div class="notif-name">${n.name} · ${getSlotLabel(n.slotKey)}</div>
            <div class="notif-text">${n.text}</div>
          </div>
          <div class="notif-time">${n.time}</div>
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
