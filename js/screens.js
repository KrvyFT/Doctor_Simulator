        function renderScreen() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const s = gameState.screen;
            if (s === 'menu') {
                const hasActiveRun = !!gameState.activeRunSnapshot;
                const canContinue = hasActiveRun && gameState.caseDataLoaded;
                const dataError = !gameState.caseDataLoaded;
                container.innerHTML = `
          <div class="menu-screen">
            <h1>值班医生模拟器</h1>
            <div class="subtitle">虚构教学病例 · 非真实诊疗建议</div>
            ${dataError ? '<div class="menu-error" role="alert">病例数据加载失败，请确认 data/cases.js 与 index.html 在同一目录。</div>' : ''}
            <div class="menu-buttons">
              <div class="menu-entry"><button class="btn-primary" id="btnCampaign" ${dataError ? 'disabled' : ''}>闯关模式</button></div>
              <div class="menu-entry"><button class="btn-primary" id="btnEndless" ${dataError ? 'disabled' : ''}>无尽模式</button></div>
              <div class="menu-entry">
                <button class="btn-secondary" id="btnContinue" ${canContinue ? '' : 'disabled'}>继续游戏</button>
                <div class="menu-entry-note">${dataError ? '病例数据不可用' : hasActiveRun ? '恢复上次未完成的班次' : '没有进行中的班次'}</div>
              </div>
              <div class="menu-entry"><button class="btn-secondary" id="btnEncyclopedia">图鉴</button></div>
              <div class="menu-entry"><button class="btn-secondary" id="btnSettings">设置</button></div>
            </div>
          </div>`;
                if (!dataError) {
                    document.getElementById('btnCampaign').addEventListener('click', () => {
                        gameState.mode = 'campaign';
                        gameState.shiftNumber = 1;
                        gameState.screen = 'select_difficulty';
                        renderScreen();
                    });
                    document.getElementById('btnEndless').addEventListener('click', () => {
                        gameState.mode = 'endless';
                        gameState.shiftNumber = 1;
                        gameState.screen = 'select_difficulty';
                        renderScreen();
                    });
                }
                document.getElementById('btnContinue').addEventListener('click', () => {
                    if (canContinue) resumeActiveRun();
                });
                document.getElementById('btnEncyclopedia').addEventListener('click', () => {
                    gameState.screen = 'encyclopedia';
                    renderScreen();
                });
                document.getElementById('btnSettings').addEventListener('click', () => openSettingsModal());
            } else if (s === 'select_difficulty') {
                container.innerHTML = `
          <div class="menu-screen">
            <h2>选择难度</h2>
            <div class="difficulty-grid">
              <button class="difficulty-btn ${gameState.difficulty==='easy'?'selected':''}" data-diff="easy">简单<span class="diff-desc">教程友好 · 时间×0.8</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='normal'?'selected':''}" data-diff="normal">普通<span class="diff-desc">标准体验 · 时间×1.0</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='hard'?'selected':''}" data-diff="hard">困难<span class="diff-desc">检索压力 · 时间×1.1</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='hell'?'selected':''}" data-diff="hell">地狱<span class="diff-desc">双危重 · 时间×1.25</span></button>
            </div>
            <button class="btn-primary" id="btnDiffNext">下一步</button>
            <button class="btn-secondary" id="btnDiffBack">返回</button>
          </div>`;
                document.querySelectorAll('[data-diff]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        gameState.difficulty = btn.dataset.diff;
                        document.querySelectorAll('[data-diff]').forEach(b => b.classList.remove(
                            'selected'));
                        btn.classList.add('selected');
                    });
                });
                document.getElementById('btnDiffNext').addEventListener('click', () => {
                    gameState.screen = 'select_dept';
                    renderScreen();
                });
                document.getElementById('btnDiffBack').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    renderScreen();
                });
            } else if (s === 'select_dept') {
                let deptHtml = '';
                DEPARTMENTS.forEach(d => {
                    deptHtml += `<button class="dept-cell ${gameState.department===d.id?'selected':''}" data-dept="${d.id}">${d.name}</button>`;
                });
                container.innerHTML = `
          <div class="menu-screen">
            <h2>选择科室</h2>
            <div class="dept-grid">${deptHtml}</div>
            <button class="btn-primary" id="btnDeptNext">下一步</button>
            <button class="btn-secondary" id="btnDeptBack">返回</button>
          </div>`;
                document.querySelectorAll('[data-dept]').forEach(btn => {
                    btn.addEventListener('click', () => {
                        gameState.department = btn.dataset.dept;
                        document.querySelectorAll('[data-dept]').forEach(b => b.classList.remove(
                            'selected'));
                        btn.classList.add('selected');
                    });
                });
                document.getElementById('btnDeptNext').addEventListener('click', () => {
                    gameState.screen = 'briefing';
                    renderScreen();
                });
                document.getElementById('btnDeptBack').addEventListener('click', () => {
                    gameState.screen = 'select_difficulty';
                    renderScreen();
                });
            } else if (s === 'briefing') {
                const shift = gameState.shiftNumber % 2 === 1 ? 'day' : 'night';
                gameState.shiftType = shift;
                const range = getShiftRange(shift);
                const shiftLabel = shift === 'day' ? '白班 08:00–17:00' : '夜班 17:00–次日 08:00';
                container.innerHTML = `
          <div class="menu-screen">
            <h2>班次确认</h2>
            <p>科室：${getDeptName(gameState.department)}</p>
            <p>难度：${getDifficultyName(gameState.difficulty)}</p>
            <p>班种：${shiftLabel}</p>
            <p>模式：${gameState.mode === 'campaign' ? '闯关' : '无尽'} · 第${gameState.shiftNumber}班</p>
            <button class="btn-primary" id="btnStartShift">开始值班</button>
            <button class="btn-secondary" id="btnBriefBack">返回</button>
          </div>`;
                document.getElementById('btnStartShift').addEventListener('click', () => startShift());
                document.getElementById('btnBriefBack').addEventListener('click', () => {
                    gameState.screen = 'select_dept';
                    renderScreen();
                });
            } else if (s === 'encyclopedia') {
                renderEncyclopediaScreen();
            } else if (s === 'game') {
                renderGameHUD();
            } else if (s === 'handoff' || s === 'settle') {
                const score = gameState.score;
                const stars = getStarRating(score);
                const starStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
                const endedEarly = !!gameState.endedEarly;
                const earlyCampaignSettlement = endedEarly && gameState.mode === 'campaign';
                const newAdmits = gameState.patients.length;
                const criticalCount = gameState.patients.filter(p => p.critical && p.status === 'active').length;
                const severeCount = gameState.patients.filter(p => p.severityTier >= 4 && !p.critical && p.status ===
                    'active').length;
                const deathCount = gameState.deaths;
                const tipsHtml = gameState.handoffTips.map(t => `<li>${t}</li>`).join('');
                let unlockText = '';
                if (gameState.mode === 'campaign' && !endedEarly) {
                    const nextLevel = 'L' + String(gameState.shiftNumber + 1).padStart(2, '0');
                    if (gameState.shiftNumber < 8) {
                        unlockText = `通关可解锁下一关 ${nextLevel}`;
                    } else {
                        unlockText = '已完成全部关卡！';
                    }
                }
                const unlockHtml = unlockText ? `<p>${unlockText}</p>` : '';
                const handoffTitle = earlyCampaignSettlement ? '提前离岗结算' : '交班统计';
                const earlyLeaveHtml = earlyCampaignSettlement ?
                    '<p>未到达交班时刻，本班不计入通关。</p>' : '';
                const nextAction = earlyCampaignSettlement ? '重试本关' : gameState.mode === 'campaign' ?
                    (gameState.shiftNumber < 8 ? '进入下一关' : '返回主菜单') :
                    (gameState.criticalDeaths < 3 ? '继续下一班' : '结束');
                container.innerHTML = `
          <div class="menu-screen">
            <h2>${handoffTitle}</h2>
            ${earlyLeaveHtml}
            <div class="handoff-cards">
              <div class="handoff-card"><div class="num" style="color:var(--active-text);">${newAdmits}</div><div class="label">新入院</div></div>
              <div class="handoff-card"><div class="num" style="color:var(--danger);">${criticalCount}</div><div class="label">病危</div></div>
              <div class="handoff-card"><div class="num" style="color:var(--warn);">${severeCount}</div><div class="label">病重</div></div>
              <div class="handoff-card"><div class="num" style="color:var(--ink);">${deathCount}</div><div class="label">死亡</div></div>
            </div>
            <div style="margin:12px 0;">
              <h3>班次结算</h3>
              <p>总分：<strong>${score}</strong>（${getDifficultyName(gameState.difficulty)} × ${getDifficultyMultiplier(gameState.difficulty)}${gameState.usedHintsThisShift?' × 0.55 提示局':''}）</p>
              <div class="settle-stars">${starStr}</div>
              <p>班次难度评级：${gameState.shiftRating > 0 ? '+' : ''}${gameState.shiftRating}</p>
              ${gameState.returnHospitalCount > 0 ? `<p style="color:var(--danger);font-size:12px;">离院后病情恶化返院：${gameState.returnHospitalCount} 人次（基础分 -${Math.abs(GameScoring.getReturnHospitalPenalty(gameState.returnHospitalCount))}，受难度倍率影响）</p>` : ''}
              ${unlockHtml}
            </div>
            ${tipsHtml?'<div style="text-align:left;margin:8px 0;"><h4 style="font-weight:700;font-size:13px;">最容易被忽略</h4><ul style="padding-left:20px;font-size:12px;">'+tipsHtml+'</ul></div>':''}
            <div class="menu-buttons">
              <button class="btn-primary" id="btnNextAction">${nextAction}</button>
              <button class="btn-secondary" id="btnSettleMenu">主菜单</button>
            </div>
          </div>`;
                document.getElementById('btnNextAction').addEventListener('click', () => {
                    if (gameState.endedEarly && gameState.mode === 'campaign') {
                        resetShift();
                        gameState.screen = 'briefing';
                        renderScreen();
                        return;
                    }
                    if (gameState.mode === 'campaign') {
                        if (gameState.shiftNumber < 8) {
                            gameState.shiftNumber++;
                            gameState.screen = 'briefing';
                            renderScreen();
                        } else {
                            gameState.screen = 'menu';
                            gameState.shiftNumber = 1;
                            renderScreen();
                        }
                    } else {
                        // endless: select next dept
                        if (gameState.criticalDeaths >= 3) {
                            gameState.screen = 'endless_fail';
                            renderScreen();
                        } else {
                            gameState.screen = 'select_dept';
                            gameState.shiftNumber++;
                            renderScreen();
                        }
                    }
                });
                document.getElementById('btnSettleMenu').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    renderScreen();
                });
            } else if (s === 'endless_fail') {
                container.innerHTML = `
          <div class="menu-screen">
            <h2>无尽模式结束</h2>
            <div class="game-over-panel">
              <h2 style="color:var(--danger);">三名危重患者不幸去世</h2>
              <p>最长存活班次数：${gameState.endlessBestShifts}</p>
              <p>本班评分：${gameState.score}</p>
            </div>
            <button class="btn-primary" id="btnFailMenu">返回主菜单</button>
          </div>`;
                document.getElementById('btnFailMenu').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    gameState.patients = [];
                    gameState.criticalDeaths = 0;
                    renderScreen();
                });
            } else if (s === 'campaign_fail') {
                container.innerHTML = `
          <div class="menu-screen">
            <h2>闯关失败</h2>
            <div class="game-over-panel">
              <h2 style="color:var(--danger);">本班危重死亡 ≥ 2</h2>
              <p>本班评分：${gameState.score}</p>
              <p>可重新尝试本关</p>
            </div>
            <button class="btn-primary" id="btnRetry">重试本关</button>
            <button class="btn-secondary" id="btnFailMenu">返回主菜单</button>
          </div>`;
                document.getElementById('btnRetry').addEventListener('click', () => {
                    resetShift();
                    gameState.screen = 'briefing';
                    renderScreen();
                });
                document.getElementById('btnFailMenu').addEventListener('click', () => {
                    gameState.screen = 'menu';
                    gameState.patients = [];
                    gameState.deaths = 0;
                    gameState.shiftNumber = 1;
                    renderScreen();
                });
            }
            const handoffCards = container.querySelector('.handoff-cards');
            if (handoffCards) {
                applyStaggerEntrance(handoffCards, '.handoff-card', 4);
            }
            window.scrollTo(0, 0);
        }

        function renderGameHUD() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const shiftLabel = gameState.shiftType === 'day' ? '白班' : '夜班';
            const deptName = getDeptName(gameState.department);
            const p = getSelectedPatient();
            let narrativeHtml = '';
            if (p) {
                const isOutpatientOrER = !!(p.slotKey && p.slotKey.startsWith('op-'));
                const exitActionBtn = isOutpatientOrER
                    ? '<button class="btn-secondary btn-finish-diag" id="btnFinishDiagnosis">结束诊断</button>'
                    : '<button class="btn-secondary" id="btnDischarge" style="color:var(--warn);">办理出院</button>';
                narrativeHtml = `
          <div class="narrative-meta">
            ${p.critical?'<span class="narrative-pill pill-critical">危重</span>':''}
            ${p.severityTier>=4&&!p.critical?'<span class="narrative-pill pill-severe">病重</span>':''}
            ${p.isReturned?'<span class="narrative-pill pill-returned">恶化返院</span>':''}
            <span class="narrative-pill pill-info">${p.label}</span>
          </div>
          <div class="narrative-title">${p.name} · ${p.age}岁${p.sex==='male'?'男':'女'}</div>
          <div class="narrative-quote">${p.caseData.patientStatement || p.caseData.chiefComplaint}</div>
          <div class="info-block"><h4>病历</h4><p>${p.caseData.medicalRecord}</p></div>
          <div class="info-block"><h4>患者自述</h4><p>${p.caseData.patientStatement}</p></div>
          ${p.hasSeenPhysicalExam?'<div class="info-block"><h4>查体</h4><p>'+p.caseData.physicalExam+'</p></div>':'<button class="btn-ghost" id="btnPhysicalExam" style="font-size:12px;">查体（10分钟）</button>'}
          ${p.examsDone.length>0?'<div class="info-block"><h4>检查结果</h4>' + p.examsDone.map(e=>'<p>· '+e.displayName+'：'+e.result+'</p>').join('') + '</div>':''}
          ${p.diagnosisId?'<div class="info-block"><h4>诊断</h4><p>' + (p.caseData.diagnosisOptions.find(d=>d.id===p.diagnosisId)?.label||p.diagnosisId) + (p.diagnosisCorrect===true?'（已确认）':'（有误）') + '</p></div>':''}
          <div class="complexity-display">复杂度 ${p.complexity}</div>
          ${p.critical&&!p.stabilized?'<div style="font-size:12px;color:var(--danger);font-weight:700;">危重 · 剩余约 ' + Math.max(0,Math.ceil(p.deathCountdown||0)) + ' 分钟</div>':''}
          <div class="action-buttons">
            <button class="btn-secondary" id="btnExam">开具检查</button>
            <button class="btn-secondary" id="btnDiag">开具诊断</button>
            <button class="btn-secondary" id="btnDrug">用药</button>
            <button class="btn-secondary" id="btnDevice">仪器</button>
            <button class="btn-secondary" id="btnConsult" disabled>会诊</button>
            <button class="btn-ghost" id="btnFullChart">查看完整病历</button>
            ${exitActionBtn}
            <button class="btn-ghost" id="btnTransfer">收治入院/转床</button>
          </div>`;
            } else {
                narrativeHtml = `<div class="narrative-title">请选择患者</div>
          <div class="info-block"><p>点击右侧诊室/病床格子查看患者详情并处理。</p></div>`;
            }
            const opIndices = gameState.shiftType === 'night' ? [1, 2] : [1, 2, 3, 4, 5, 6];
            const notifHtml = '<div class="notification-stack" id="notifStack" aria-live="polite"></div>';
            container.innerHTML = `
        <div class="game-header">
          <div>
            <div class="dept-title">${deptName} · ${shiftLabel}</div>
            <div class="dept-sub">假如你是今天的值班医生</div>
          </div>
          <div>
            <div class="clock">${formatTime(gameState.gameMinutes)}</div>
            <div class="shift-info">${gameState.shiftType==='day'?'08:00–17:00':'17:00–次日 08:00'}${gameState.overtimeActive?' · 加班中':''}</div>
          </div>
        </div>
        <div class="notification-band">${notifHtml}</div>
        <div class="main-hud">
          <div class="left-narrative" id="leftNarrative">${narrativeHtml}</div>
          <div class="right-slots">
            <div class="slot-section"><h3>${gameState.shiftType === 'night' ? '急诊留观' : '门诊'}</h3><div class="slot-grid ${gameState.shiftType === 'night' ? 'night-op-grid' : ''}">${opIndices.map(i=>renderSlotCell('op-'+String(i).padStart(2,'0'), getPatientBySlot('op-'+String(i).padStart(2,'0')), i)).join('')}</div></div>
            <div class="slot-section"><h3>病房</h3><div class="slot-grid">${[1,2,3,4,5,6].map(i=>renderSlotCell('wd-'+String(i).padStart(2,'0'), getPatientBySlot('wd-'+String(i).padStart(2,'0')), i)).join('')}</div></div>
          </div>
        </div>
        <div class="bottom-rating-bar">
          <div class="rating-track"><div class="rating-pointer" id="ratingPointer"></div></div>
          <div class="rating-scale"><span>100</span><span>50</span><span>0</span><span>−50</span><span>−100</span></div>
          <div class="rating-current" id="ratingCurrent">当前 +100</div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;padding:6px 12px;flex-shrink:0;">
          <button class="btn-secondary" id="btnStandby15" style="min-height:36px;font-size:11px;padding:6px 10px;" ${gameState.overtimeActive ? 'disabled' : ''}>待命15分钟</button>
          <button class="btn-secondary" id="btnStandby30" style="min-height:36px;font-size:11px;padding:6px 10px;" ${gameState.overtimeActive ? 'disabled' : ''}>待命30分钟</button>
          <button class="btn-ghost" id="btnMenuLeave" style="min-height:36px;font-size:11px;">离开</button>
        </div>`;
            document.querySelectorAll('.slot-cell').forEach(el => {
                el.addEventListener('click', () => {
                    const key = el.dataset.slot;
                    const pat = getPatientBySlot(key);
                    if (pat) selectPatient(pat.uid, key);
                });
            });
            if (p) {
                document.getElementById('btnExam').addEventListener('click', () => openExamModal(p.uid));
                document.getElementById('btnDiag').addEventListener('click', () => openDiagnosisModal(p.uid));
                document.getElementById('btnDrug').addEventListener('click', () => openDrugModal(p.uid));
                document.getElementById('btnDevice').addEventListener('click', () => openDeviceModal(p.uid));
                document.getElementById('btnConsult').addEventListener('click', () => openConsultModal(p.uid));
                document.getElementById('btnFullChart').addEventListener('click', () => openFullChart(p.uid));
                const btnFinishDiag = document.getElementById('btnFinishDiagnosis');
                if (btnFinishDiag) {
                    btnFinishDiag.addEventListener('click', () => handleFinishDiagnosis(p.uid));
                }
                const btnDischarge = document.getElementById('btnDischarge');
                if (btnDischarge) {
                    btnDischarge.addEventListener('click', () => handleDischarge(p.uid));
                }
                document.getElementById('btnTransfer').addEventListener('click', () => handleTransfer(p.uid));
                if (!p.hasSeenPhysicalExam && document.getElementById('btnPhysicalExam')) {
                    document.getElementById('btnPhysicalExam').addEventListener('click', () => performPhysicalExam(p
                        .uid));
                }
                updateConsultButtonState(p);
            }
            document.getElementById('btnStandby15').addEventListener('click', () => standbyTime(15));
            document.getElementById('btnStandby30').addEventListener('click', () => standbyTime(30));
            document.getElementById('btnMenuLeave').addEventListener('click', () => {
                if (confirm('确定提前离岗？未处理的危重患者可能导致严重后果。')) {
                    endShift(true);
                }
            });
            updateShiftRatingDisplay();
            renderNotifications();
            attachAbbrevTipListeners();
            window.scrollTo(0, 0);
        }

        function renderSlotCell(slotKey, patient, index) {
            if (!patient) {
                const label = slotKey.startsWith('op-') ? '门诊' : '病房';
                return `<div class="slot-cell empty-slot" data-slot="${slotKey}">${label}${index}</div>`;
            }
            const tier = getSeverityTier(patient.complexity || 0);
            const isSelected = gameState.selectedPatientId === patient.uid;
            const faceId = getDisplayFace(patient.faceId, tier);
            const faceSvg = renderFace(faceId, 28);
            const slotLabel = slotKey.startsWith('op-') ?
                (gameState.shiftType === 'night' ? '急诊留观' + index : '门诊' + index) :
                '病房' + index + '床';
            let extraClass = `tier-${tier}`;
            if (patient.critical && !patient.stabilized) extraClass += ' critical-flash';
            if (patient.isReturned) extraClass += ' returned-slot';
            if (isSelected) extraClass += ' selected';
            return `<div class="slot-cell ${extraClass}" data-slot="${slotKey}" title="${patient.name} · ${patient.label}">
        <span class="slot-face">${faceSvg}</span>
        <span class="slot-name">${patient.name}</span>
        <span class="slot-label">${patient.label}</span>
      </div>`;
        }

        function startShift() {
            // reset shift state
            resetShift();
            gameState.screen = 'game';
            gameState.startMinutes = getShiftRange(gameState.shiftType).start;
            gameState.endMinutes = gameState.shiftType === 'day' ? 17 * 60 : 8 * 60 + 24 * 60;
            gameState.gameMinutes = gameState.shiftType === 'day' ? 8 * 60 : 17 * 60;
            gameState.slotCap = gameState.shiftType === 'day' ? 12 : 8;
            spawnInitialPatients();
            renderScreen();
            saveGame();
        }

        function resetShift() {
            gameState.patients = [];
            gameState.notifications = [];
            gameState.extractedNotifId = null;
            gameState.shiftRating = 100;
            gameState.score = 0;
            gameState.wrongDiagnoses = 0;
            gameState.wrongTreatments = 0;
            gameState.deaths = 0;
            gameState.leftAgainstAdvice = 0;
            gameState.unstableDischarges = 0;
            gameState.harmfulExtras = 0;
            gameState.suboptimalExtras = 0;
            gameState.correctDiagnoses = 0;
            gameState.correctTreatments = 0;
            gameState.stabilizedCriticals = 0;
            gameState.successfulConsults = 0;
            gameState.unstablePrognosisCount = 0;
            gameState.completenessScoreDelta = 0;
            gameState.completenessRatingDelta = 0;
            gameState.returnHospitalCount = 0;
            gameState.finishedDiagnosesCount = 0;
            gameState.handoffTips = [];
            gameState.usedCaseIds = new Set();
            gameState.scheduledEvents = [];
            gameState.waitingQueue = [];
            gameState.followups = [];
            gameState.overtimeActive = false;
            gameState.overtimeMinutes = 0;
            gameState.criticalSpawned = 0;
            gameState.usedHintsThisShift = gameState.settings.hintsEnabled;
            gameState.runFlags.usedHints = gameState.settings.hintsEnabled;
            gameState.selectedPatientId = null;
            gameState.pendingConsult = null;
            gameState.pendingDischargeId = null;
            gameState.pendingFullChartId = null;
            gameState.activeRunSnapshot = null;
            gameState.endedEarly = false;
        }

        function openSettingsModal() {
            let html = `<div class="modal-header"><h2>设置</h2><button class="modal-close" id="modalClose">×</button></div>
        <div class="modal-body">`;
            const items = [
                { key: 'hintsEnabled', label: '提示', desc: '开启后标出正确选项（本班得分×0.55）', type: 'toggle' },
                { key: 'abbrevTipsEnabled', label: '显示缩写提示', desc: '关闭后缩写不可点击', type: 'toggle' },
                { key: 'sfx', label: '音效', desc: '按钮与通知音效', type: 'toggle' },
                { key: 'music', label: '音乐', desc: '极简环境底噪', type: 'toggle' },
                { key: 'reduceMotion', label: '减少动效', desc: '与系统偏好并行', type: 'toggle' },
                { key: 'notifAutoDismissSec', label: '通知自动消失', desc: '秒', type: 'segmented', values: [5, 8, 12] },
                { key: 'fontScale', label: '界面文字', desc: '%', type: 'segmented', values: [90, 100, 110] },
                { key: 'keepUnreadInStack', label: '通知跳转后保留未读', desc: '默认关闭', type: 'toggle' }
            ];
            items.forEach(item => {
                const val = gameState.settings[item.key];
                if (item.type === 'toggle') {
                    html += `<div class="settings-row">
            <div><label>${item.label}</label><div class="settings-desc">${item.desc}</div></div>
            <button class="toggle-switch ${val?'on':''}" data-setting="${item.key}"></button>
          </div>`;
                } else if (item.type === 'segmented') {
                    let segHtml = '';
                    item.values.forEach(v => {
                        segHtml +=
                            `<button class="seg-btn ${val===v?'selected':''}" data-seg-key="${item.key}" data-seg-val="${v}">${v}</button>`;
                    });
                    html += `<div class="settings-row">
            <div><label>${item.label}</label><div class="settings-desc">${item.desc}</div></div>
            <div class="segmented">${segHtml}</div>
          </div>`;
                }
            });
            html += `<div class="settings-danger-zone">
                <h3>重置存档</h3>
                <p>清除全部进度、图鉴与设置，此操作不可恢复。</p>
                <button class="btn-danger" id="btnResetSave">重置存档</button>
            </div>`;
            html +=
                `</div><div class="modal-actions"><button class="btn-secondary" id="settingsClose">完成</button></div>`;
            showModalHTML(html);
            document.getElementById('modalClose').addEventListener('click', closeModal);
            document.getElementById('settingsClose').addEventListener('click', () => {
                closeModal();
                saveGame();
                if (gameState.screen === 'game') renderHUD();
            });
            document.querySelectorAll('[data-setting]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.setting;
                    gameState.settings[key] = !gameState.settings[key];
                    btn.classList.toggle('on');
                    if (key === 'hintsEnabled' && gameState.screen === 'game') {
                        gameState.runFlags.usedHints = true;
                        gameState.usedHintsThisShift = true;
                    }
                    if (key === 'reduceMotion') applyMotionPreference();
                    if (key === 'music') {
                        if (gameState.settings.music) audioEngine.startMusic();
                        else audioEngine.stopMusic();
                    }
                    saveGame();
                });
            });
            document.querySelectorAll('.seg-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const key = btn.dataset.segKey;
                    const val = parseInt(btn.dataset.segVal);
                    gameState.settings[key] = val;
                    document.querySelectorAll(`.seg-btn[data-seg-key="${key}"]`).forEach(b => b.classList
                        .remove('selected'));
                    btn.classList.add('selected');
                    if (key === 'fontScale') {
                        document.documentElement.style.setProperty('--font-scale', String(val / 100));
                    }
                    saveGame();
                });
            });
            document.getElementById('btnResetSave').addEventListener('click', () => {
                if (confirm('确定要重置所有存档吗？此操作不可恢复。')) {
                    localStorage.removeItem('dutyDoctorSim.save.v1');
                    location.reload();
                }
            });
            applyStaggerEntrance(document.querySelector('.modal-body'), '.settings-row, .settings-danger-zone', 8);
        }

        function attachAbbrevTipListeners() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            if (!gameState.settings.abbrevTipsEnabled) {
                container.querySelectorAll('.abbrev-tip').forEach(el => el.classList.add('hidden'));
                return;
            }
            container.querySelectorAll('.abbrev-tip').forEach(el => {
                if (el.dataset.tipBound) return;
                el.dataset.tipBound = 'true';
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showAbbrevTip(el);
                });
            });
        }

        function showAbbrevTip(triggerEl) {
            closeAbbrevPopover();
            const abbrevText = triggerEl.textContent.trim();
            const tip = ABBREV_TIPS.find(t => t.abbreviation.toLowerCase() === abbrevText.toLowerCase());
            if (!tip) return;
            const container = document.getElementById('abbrevPopoverContainer');
            if (!container) return;
            const rect = triggerEl.getBoundingClientRect();
            const popover = document.createElement('div');
            popover.className = 'abbrev-popover';
            popover.innerHTML = `<h5>${tip.abbreviation} · ${tip.zhFull}</h5>
        <p><strong>${tip.enFull}</strong></p>
        <p>${tip.meaning}</p>
        <p style="font-size:11px;">${tip.usage}</p>`;
            container.appendChild(popover);
            const popRect = popover.getBoundingClientRect();
            let top = rect.bottom + 4;
            let left = rect.left;
            if (top + popRect.height > window.innerHeight - 8) {
                top = rect.top - popRect.height - 4;
            }
            if (left + popRect.width > window.innerWidth - 8) {
                left = window.innerWidth - popRect.width - 8;
            }
            if (left < 8) left = 8;
            popover.style.top = top + 'px';
            popover.style.left = left + 'px';
            popover.addEventListener('click', (e) => {
                e.stopPropagation();
                closeAbbrevPopover();
            });
            document.addEventListener('click', closeAbbrevPopover, { once: true });
        }

        function renderHUD() {
            if (gameState.screen === 'game') renderGameHUD();
        }

        function saveGame() {
            if (gameState.screen === 'game') {
                gameState.activeRunSnapshot = buildActiveRunSnapshot();
            }
            const save = {
                version: 1,
                mode: gameState.mode,
                difficulty: gameState.difficulty,
                department: gameState.department,
                shiftNumber: gameState.shiftNumber,
                unlockedLevels: gameState.unlockedLevels,
                levelStars: gameState.levelStars,
                endlessBestShifts: gameState.endlessBestShifts,
                settings: gameState.settings,
                encyclopedia: gameState.encyclopedia || {},
                activeRun: gameState.activeRunSnapshot || null
            };
            try {
                localStorage.setItem('dutyDoctorSim.save.v1', JSON.stringify(save));
            } catch (error) {
                console.warn('存档写入失败', error);
            }
        }

        function loadGame() {
            try {
                const raw = localStorage.getItem('dutyDoctorSim.save.v1');
                if (raw) {
                    const save = JSON.parse(raw);
                    if (save.settings) gameState.settings = { ...gameState.settings, ...save.settings };
                    gameState.endlessBestShifts = save.endlessBestShifts || 0;
                    gameState.mode = save.mode || gameState.mode;
                    gameState.difficulty = save.difficulty || 'normal';
                    gameState.department = save.department || 'nephrology';
                    gameState.shiftNumber = save.shiftNumber || 1;
                    gameState.unlockedLevels = save.unlockedLevels || ['L01'];
                    gameState.levelStars = save.levelStars || {};
                    gameState.encyclopedia = save.encyclopedia || {};
                    gameState.activeRunSnapshot = save.activeRun || null;
                }
                applyMotionPreference();
                document.documentElement.style.setProperty('--font-scale', String((gameState.settings.fontScale || 100) / 100));
            } catch (e) {
                console.warn('Load game failed', e);
            }
        }

// ========== 从外部数据文件加载病例 ==========
