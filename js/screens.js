        const mobileUIState = {
            drawerOpen: false,
            lastRenderedDrawerOpen: false,
            lastRenderedPatientId: null,
            lastScrollTop: 0,
            moreMenuOpen: false,
            isClosingDrawer: false
        };

        const HOME_DUTY_TIPS = [
            '病房患者与急诊危重患者可直接预约手术；普通门诊需先收治入院再安排手术。',
            '门诊点击「结束诊断」不消耗班次时间，但未稳妥处置的患者可能在 5 分钟内病情恶化返院。',
            '手术中患者会保留原床位并暂停危重倒计时，期间仍可随时翻阅完整病历。',
            '若首次误选了错误术式，再次预约并做对手术将自动抵消此前失误扣分。',
            '病历和检查报告中带虚线下划线的医学缩写（如 ECG、CT、BNP）均可点击查看中文释义。',
            '诊断出超出本科诊疗范围的疾病后，「会诊」按钮会自动点亮，请对口科室协助可稳妥得分。',
            '危重患者若未及时稳定，死亡倒计时归零将直接导致死亡；白班与夜班危重节奏有所不同。',
            '在困难/地狱难度下，药房和仪器列表支持直接输入拼音首字母快速检索。',
            '已做对手术的患者按钮不会置灰，但若无指征再次重复预约手术将按过度医疗扣分。',
            '交班时刻仍有手术进行中的患者会在交班时自动提前结算，无需担心卡住班次。',
            '开启设置中的「提示」可标出正确诊断、用药、仪器与术式，适合熟悉临床流程，本班总分 ×0.55。',
            '图鉴会自动收录你在值班中遇到过的病例及其标准诊疗方案，随时可以回顾复盘。'
        ];

        let homeTipIndex = Math.floor(Math.random() * HOME_DUTY_TIPS.length);

        function getHomeDashboardStats() {
            const deptList = typeof DEPARTMENTS !== 'undefined' && Array.isArray(DEPARTMENTS) ? DEPARTMENTS : [];
            const deptCount = deptList.length || 16;
            let totalCases = 0;
            if (typeof window !== 'undefined' && window.CASES_DATA) {
                Object.values(window.CASES_DATA).forEach(list => {
                    if (Array.isArray(list)) totalCases += list.length;
                });
            }
            const unlocked = Array.isArray(gameState.unlockedLevels) && gameState.unlockedLevels.length
                ? gameState.unlockedLevels
                : ['L01'];
            let maxLevelNum = 1;
            unlocked.forEach(code => {
                const match = String(code).match(/(\d+)/);
                if (match) maxLevelNum = Math.max(maxLevelNum, parseInt(match[1], 10));
            });
            const levelLabel = 'L' + String(Math.min(8, Math.max(1, maxLevelNum))).padStart(2, '0');
            const totalStars = Object.values(gameState.levelStars || {}).reduce(
                (sum, val) => sum + (Number.isFinite(Number(val)) ? Math.max(0, Number(val)) : 0),
                0
            );
            const endlessBest = Math.max(0, Math.floor(Number(gameState.endlessBestShifts || 0)));
            const collectedCases = Object.keys(gameState.encyclopedia || {}).length;
            const collectionPct = totalCases > 0 ? Math.min(100, Math.round((collectedCases / totalCases) * 100)) : 0;
            return {
                deptCount,
                totalCases,
                levelLabel,
                totalStars,
                endlessBest,
                collectedCases,
                collectionPct
            };
        }

        function formatActiveRunSummary(run) {
            if (!run) return '没有进行中的班次';
            const dept = typeof getDeptName === 'function' ? getDeptName(run.department) : (run.department || '值班中');
            const shiftLabel = run.shiftType === 'night' ? '夜班' : '白班';
            const clock = typeof formatTime === 'function' && Number.isFinite(Number(run.gameMinutes))
                ? formatTime(run.gameMinutes)
                : '';
            return clock ? `${dept} · ${shiftLabel} · ${clock}` : `${dept} · ${shiftLabel}`;
        }

        function isCompactViewport() {
            return typeof window !== 'undefined' &&
                typeof window.matchMedia === 'function' &&
                window.matchMedia('(max-width: 1023px)').matches;
        }

        function openMobileDrawerState() {
            mobileUIState.drawerOpen = true;
            mobileUIState.moreMenuOpen = false;
            mobileUIState.isClosingDrawer = false;
        }

        function resetMobileUIState() {
            mobileUIState.drawerOpen = false;
            mobileUIState.lastRenderedDrawerOpen = false;
            mobileUIState.lastRenderedPatientId = null;
            mobileUIState.lastScrollTop = 0;
            mobileUIState.moreMenuOpen = false;
            mobileUIState.isClosingDrawer = false;
        }

        function closeMobileDrawer(immediate = false) {
            if (!mobileUIState.drawerOpen && !mobileUIState.lastRenderedDrawerOpen) return;
            const drawer = document.getElementById('leftNarrative');
            const backdrop = document.getElementById('drawerBackdrop');
            const bottomDock = document.getElementById('hudBottomDock');
            mobileUIState.drawerOpen = false;
            mobileUIState.moreMenuOpen = false;

            const restoreBottomDock = () => {
                if (!bottomDock) return;
                bottomDock.removeAttribute('data-swiping');
                bottomDock.style.transform = '';
                bottomDock.style.opacity = '';
                bottomDock.style.visibility = '';
                if (bottomDock.classList) bottomDock.classList.remove('dock-hidden');
                if (typeof bottomDock.removeAttribute === 'function') {
                    bottomDock.removeAttribute('aria-hidden');
                }
            };

            if (immediate || !drawer || !isCompactViewport() || prefersReducedMotion()) {
                mobileUIState.lastRenderedDrawerOpen = false;
                mobileUIState.lastRenderedPatientId = null;
                mobileUIState.isClosingDrawer = false;
                if (drawer && drawer.classList) {
                    drawer.classList.remove('drawer-open', 'drawer-entering');
                    drawer.style.transform = '';
                }
                if (backdrop && backdrop.classList) {
                    backdrop.classList.remove('open');
                    backdrop.style.opacity = '';
                }
                restoreBottomDock();
                return;
            }

            if (mobileUIState.isClosingDrawer) return;
            mobileUIState.isClosingDrawer = true;
            drawer.removeAttribute('data-swiping');
            drawer.style.transform = '';
            drawer.classList.remove('drawer-open', 'drawer-entering');
            if (backdrop && backdrop.classList) {
                backdrop.style.opacity = '';
                backdrop.classList.remove('open');
            }
            restoreBottomDock();
            setTimeout(() => {
                mobileUIState.isClosingDrawer = false;
                if (!mobileUIState.drawerOpen) {
                    mobileUIState.lastRenderedDrawerOpen = false;
                    mobileUIState.lastRenderedPatientId = null;
                }
            }, 340);
        }

        function setMobileMoreMenuOpen(open) {
            mobileUIState.moreMenuOpen = Boolean(open);
            const menu = document.getElementById('hudMoreMenu');
            const trigger = document.getElementById('btnMobileMore');
            if (menu && menu.classList) {
                menu.classList.toggle('open', mobileUIState.moreMenuOpen);
            }
            if (trigger && trigger.classList) {
                trigger.classList.toggle('open', mobileUIState.moreMenuOpen);
                trigger.setAttribute('aria-expanded', mobileUIState.moreMenuOpen ? 'true' : 'false');
            }
        }

        function attachDrawerDragGesture(drawer, backdrop, scrollEl, bottomDock) {
            if (!drawer || typeof drawer.addEventListener !== 'function') return;
            let tracking = false;
            let startY = 0;
            let startTime = 0;
            let currentOffset = 0;
            let lastY = 0;
            let lastTime = 0;
            let velocity = 0;

            const onPointerDown = (event) => {
                if (!isCompactViewport() || !mobileUIState.drawerOpen) return;
                if (event.button && event.button !== 0) return;
                if (event.target && typeof event.target.closest === 'function') {
                    if (event.target.closest('.action-buttons') || event.target.closest('button')) return;
                    const inHeader = !!event.target.closest('.drawer-chrome');
                    if (!inHeader && scrollEl && scrollEl.scrollTop > 2) return;
                }
                tracking = true;
                startY = event.clientY;
                lastY = event.clientY;
                startTime = Date.now();
                lastTime = startTime;
                currentOffset = 0;
                velocity = 0;
            };

            const onPointerMove = (event) => {
                if (!tracking) return;
                const dy = event.clientY - startY;
                if (dy < 0 && (!event.target || !event.target.closest || !event.target.closest('.drawer-chrome'))) {
                    if (scrollEl && scrollEl.scrollTop >= 0 && !drawer.hasAttribute('data-swiping')) {
                        tracking = false;
                        return;
                    }
                }
                if (dy > 6 || drawer.hasAttribute('data-swiping')) {
                    if (!drawer.hasAttribute('data-swiping')) {
                        drawer.setAttribute('data-swiping', 'true');
                        if (backdrop) backdrop.setAttribute('data-swiping', 'true');
                        if (bottomDock) bottomDock.setAttribute('data-swiping', 'true');
                    }
                    const now = Date.now();
                    const dt = Math.max(1, now - lastTime);
                    velocity = (event.clientY - lastY) / dt;
                    lastY = event.clientY;
                    lastTime = now;
                    // Downward 1:1 tracking; upward gentle rubber-band resistance.
                    currentOffset = dy >= 0 ? dy : dy * 0.18;
                    drawer.style.transform = `translate3d(0, ${currentOffset}px, 0)`;
                    const height = Math.max(240, drawer.offsetHeight || 480);
                    const dismissProgress = Math.max(0, Math.min(1, Math.max(0, currentOffset) / height));
                    if (backdrop) {
                        backdrop.style.opacity = String(1 - dismissProgress);
                    }
                    if (bottomDock) {
                        // Reveal bottom dock smoothly in sync with drawer downward drag progress.
                        bottomDock.style.visibility = dismissProgress > 0.01 ? 'visible' : '';
                        bottomDock.style.opacity = dismissProgress.toFixed(3);
                        bottomDock.style.transform = `translate3d(0, ${((1 - dismissProgress) * 110).toFixed(2)}%, 0)`;
                    }
                }
            };

            const finishDrag = (cancelled) => {
                if (!tracking) return;
                tracking = false;
                if (!drawer.hasAttribute('data-swiping')) return;
                drawer.removeAttribute('data-swiping');
                if (backdrop) backdrop.removeAttribute('data-swiping');
                if (bottomDock) bottomDock.removeAttribute('data-swiping');
                const height = Math.max(240, drawer.offsetHeight || 480);
                const distanceThreshold = Math.min(120, height * 0.28);
                const shouldDismiss = !cancelled && (currentOffset > distanceThreshold || (velocity > 0.55 && currentOffset > 28));
                if (shouldDismiss) {
                    closeMobileDrawer(false);
                } else {
                    drawer.style.transform = '';
                    if (backdrop) backdrop.style.opacity = '';
                    if (bottomDock) {
                        bottomDock.style.transform = '';
                        bottomDock.style.opacity = '';
                        bottomDock.style.visibility = '';
                    }
                }
            };

            drawer.addEventListener('pointerdown', onPointerDown, { passive: true });
            drawer.addEventListener('pointermove', onPointerMove, { passive: true });
            drawer.addEventListener('pointerup', () => finishDrag(false), { passive: true });
            drawer.addEventListener('pointercancel', () => finishDrag(true), { passive: true });
        }

        function renderScreen() {
            const container = document.getElementById('screenContainer');
            if (!container) return;
            const s = gameState.screen;
            if (s !== 'game') {
                resetMobileUIState();
            }
            if (document.body && document.body.classList) {
                document.body.classList.toggle('screen-game-active', s === 'game');
                document.body.classList.toggle('screen-menu-active', s === 'menu');
            }
            if (s === 'menu') {
                const hasActiveRun = !!gameState.activeRunSnapshot;
                const canContinue = hasActiveRun && gameState.caseDataLoaded;
                const dataError = !gameState.caseDataLoaded;
                const stats = getHomeDashboardStats();
                const currentTip = HOME_DUTY_TIPS[homeTipIndex % HOME_DUTY_TIPS.length];
                const continueNote = dataError
                    ? '病例数据不可用'
                    : hasActiveRun
                        ? formatActiveRunSummary(gameState.activeRunSnapshot)
                        : '没有进行中的班次';
                const statusBadgeText = dataError ? '数据异常' : (hasActiveRun ? '值班进行中' : '值班就绪');
                const statusBadgeClass = dataError ? 'status-error' : (hasActiveRun ? 'status-active' : 'status-ready');
                const caseScaleText = stats.totalCases > 0
                    ? `${stats.deptCount} 科 · ${stats.totalCases} 例`
                    : `${stats.deptCount} 个科室`;

                container.innerHTML = `
          <div class="menu-screen home-menu-screen">
            <div class="home-menu-main">
              <header class="home-hero-card">
                <div class="home-hero-brand">
                  <div class="home-emblem" aria-hidden="true">
                    <svg viewBox="0 0 40 40" width="32" height="32" fill="none">
                      <rect x="16" y="7" width="8" height="26" rx="2.5" fill="currentColor"></rect>
                      <rect x="7" y="16" width="26" height="8" rx="2.5" fill="currentColor"></rect>
                      <circle cx="20" cy="20" r="18" stroke="currentColor" stroke-width="1.6" stroke-opacity="0.28"></circle>
                    </svg>
                  </div>
                  <div class="home-hero-copy">
                    <div class="home-kicker">ON-CALL CLINICAL SIMULATOR</div>
                    <h1>值班医生模拟器</h1>
                    <div class="subtitle">问诊 · 查体 · 辅检 · 手术 · 守好你的每一班值守</div>
                  </div>
                </div>
                <div class="home-ecg-monitor ${dataError ? 'is-error' : ''}" aria-hidden="true">
                  <div class="home-ecg-head">
                    <span class="home-ecg-status"><span class="home-ecg-dot"></span>${statusBadgeText}</span>
                    <span class="home-ecg-hr">${dataError ? 'ERR' : 'HR 72'}<small>${dataError ? '' : ' bpm'}</small></span>
                  </div>
                  <div class="home-ecg-wave-wrap">
                    <svg class="home-ecg-svg" viewBox="0 0 260 46" preserveAspectRatio="none">
                      <path class="home-ecg-grid-line" d="M0 23 H260"></path>
                      <path class="home-ecg-track" d="M0 26 L36 26 L44 26 L49 18 L54 26 L62 26 L66 30 L72 6 L78 39 L84 23 L90 26 L104 26 L112 20 L120 26 L160 26 L168 26 L173 19 L178 26 L186 26 L190 30 L196 7 L202 38 L208 23 L214 26 L228 26 L236 20 L244 26 L260 26"></path>
                      <path class="home-ecg-pulse" d="M0 26 L36 26 L44 26 L49 18 L54 26 L62 26 L66 30 L72 6 L78 39 L84 23 L90 26 L104 26 L112 20 L120 26 L160 26 L168 26 L173 19 L178 26 L186 26 L190 30 L196 7 L202 38 L208 23 L214 26 L228 26 L236 20 L244 26 L260 26"></path>
                    </svg>
                  </div>
                </div>
              </header>

              ${dataError ? '<div class="menu-error home-data-error" role="alert">病例数据加载失败，请确认 data/cases.js 与 index.html 在同一目录。</div>' : ''}

              <div class="home-bento-grid">
                <section class="home-card home-panel-actions" aria-label="值班入口">
                  <div class="home-card-header">
                    <span class="home-card-title">值班入口</span>
                    <span class="home-status-pill ${statusBadgeClass}">${statusBadgeText}</span>
                  </div>
                  <div class="menu-buttons">
                    <div class="menu-entry">
                      <button class="btn-primary home-action-btn" id="btnCampaign" ${dataError ? 'disabled' : ''}>
                        <span class="home-btn-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 17V4"></path>
                            <path d="M4 4h10l-2 4 2 4H4"></path>
                          </svg>
                        </span>
                        <span class="home-btn-label">闯关模式</span>
                        <span class="home-btn-chevron" aria-hidden="true">›</span>
                      </button>
                    </div>
                    <div class="menu-entry">
                      <button class="btn-primary home-action-btn" id="btnEndless" ${dataError ? 'disabled' : ''}>
                        <span class="home-btn-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M7.2 13.5c-2 0-3.7-1.6-3.7-3.5s1.7-3.5 3.7-3.5c2.2 0 3.3 2 5.6 5 1 1.3 2 2 3.5 2 1.8 0 3.2-1.5 3.2-3.5s-1.4-3.5-3.2-3.5c-1.5 0-2.5.7-3.5 2"></path>
                          </svg>
                        </span>
                        <span class="home-btn-label">无尽模式</span>
                        <span class="home-btn-chevron" aria-hidden="true">›</span>
                      </button>
                    </div>
                    <div class="menu-entry">
                      <button class="btn-secondary home-action-btn ${canContinue ? 'home-btn-continue-ready' : ''}" id="btnContinue" ${canContinue ? '' : 'disabled'}>
                        <span class="home-btn-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <polygon points="7 5 15 10 7 15 7 5"></polygon>
                          </svg>
                        </span>
                        <span class="home-btn-label">继续游戏</span>
                        <span class="home-btn-chevron" aria-hidden="true">›</span>
                      </button>
                      <div class="menu-entry-note ${canContinue ? 'has-run' : ''}">${escapeHtml(continueNote)}</div>
                    </div>
                    <div class="menu-entry">
                      <button class="btn-secondary home-action-btn" id="btnEncyclopedia">
                        <span class="home-btn-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H16v15H6.5A2.5 2.5 0 0 0 4 19.5v-15Z"></path>
                            <path d="M8 6.5h4.5M8 10h4.5"></path>
                          </svg>
                        </span>
                        <span class="home-btn-label">图鉴</span>
                        <span class="home-btn-chevron" aria-hidden="true">›</span>
                      </button>
                    </div>
                    <div class="menu-entry">
                      <button class="btn-secondary home-action-btn" id="btnSettings">
                        <span class="home-btn-icon" aria-hidden="true">
                          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="10" cy="10" r="2.8"></circle>
                            <path d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4"></path>
                          </svg>
                        </span>
                        <span class="home-btn-label">设置</span>
                        <span class="home-btn-chevron" aria-hidden="true">›</span>
                      </button>
                    </div>
                  </div>
                </section>

                <div class="home-side-column">
                  <section class="home-card home-panel-career" aria-label="医生值班履历">
                    <div class="home-card-header">
                      <span class="home-card-title">值班履历</span>
                      <span class="home-card-meta">本地档案实时同步</span>
                    </div>
                    <div class="home-stats-grid">
                      <div class="home-stat-tile">
                        <div class="home-stat-label">闯关进度</div>
                        <div class="home-stat-value">${stats.levelLabel} <small>/ 8</small></div>
                        <div class="home-stat-sub home-stat-stars">★ ${stats.totalStars} / 24</div>
                      </div>
                      <div class="home-stat-tile">
                        <div class="home-stat-label">无尽最高</div>
                        <div class="home-stat-value">${stats.endlessBest} <small>班</small></div>
                        <div class="home-stat-sub">跨科室连续值守</div>
                      </div>
                      <div class="home-stat-tile">
                        <div class="home-stat-label">图鉴收录</div>
                        <div class="home-stat-value">${stats.collectedCases} <small>/ ${stats.totalCases || '—'}</small></div>
                        <div class="home-stat-progress" aria-hidden="true"><span style="width:${stats.collectionPct}%"></span></div>
                      </div>
                      <div class="home-stat-tile">
                        <div class="home-stat-label">病例库规模</div>
                        <div class="home-stat-value home-stat-value-compact">${caseScaleText}</div>
                        <div class="home-stat-sub">覆盖白班 / 夜班场景</div>
                      </div>
                    </div>
                  </section>

                  <section class="home-card home-panel-brief" aria-label="临床速览与值班贴士">
                    <div class="home-card-header">
                      <span class="home-card-title">临床速览 · 值班贴士</span>
                      <button class="home-tip-refresh" id="btnRefreshHomeTip" type="button" aria-label="切换下一条值班贴士">
                        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M13.5 8a5.5 5.5 0 1 1-1.4-3.7"></path>
                          <path d="M13.5 2.5v3h-3"></path>
                        </svg>
                        <span>换一条</span>
                      </button>
                    </div>
                    <div class="home-capability-pills">
                      <span class="home-cap-pill">门诊 / 急诊</span>
                      <span class="home-cap-pill">住院病房</span>
                      <span class="home-cap-pill">预约手术</span>
                      <span class="home-cap-pill">多科会诊</span>
                    </div>
                    <div class="home-tip-box">
                      <span class="home-tip-badge">TIP</span>
                      <p class="home-tip-text" id="homeTipText">${escapeHtml(currentTip)}</p>
                    </div>
                  </section>
                </div>
              </div>
            </div>
            <footer class="menu-github-footer">
              <a class="github-repo-link" id="githubRepoLink" href="https://github.com/tianxiao123456/Doctor_Simulator" target="_blank" rel="noopener noreferrer" aria-label="前往 GitHub 查看本项目开源仓库">
                <svg class="github-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                </svg>
                <span>开源仓库 · GitHub</span>
              </a>
            </footer>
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
                const btnRefreshTip = document.getElementById('btnRefreshHomeTip');
                if (btnRefreshTip) {
                    btnRefreshTip.addEventListener('click', () => {
                        homeTipIndex = (homeTipIndex + 1) % HOME_DUTY_TIPS.length;
                        const tipTextEl = document.getElementById('homeTipText');
                        if (tipTextEl) {
                            tipTextEl.textContent = HOME_DUTY_TIPS[homeTipIndex];
                            if (tipTextEl.classList) {
                                tipTextEl.classList.remove('tip-swap');
                                void tipTextEl.offsetWidth;
                                tipTextEl.classList.add('tip-swap');
                            }
                        }
                        if (btnRefreshTip.classList) {
                            btnRefreshTip.classList.remove('spinning');
                            void btnRefreshTip.offsetWidth;
                            btnRefreshTip.classList.add('spinning');
                        }
                    });
                }
                const homeMain = container.querySelector('.home-menu-main');
                if (homeMain) {
                    applyStaggerEntrance(homeMain, '.home-hero-card, .home-card', 4);
                }
            } else if (s === 'select_difficulty') {
                container.innerHTML = `
          <div class="menu-screen sub-screen">
            <h2 class="screen-sticky-title">选择难度</h2>
            <div class="difficulty-grid">
              <button class="difficulty-btn ${gameState.difficulty==='easy'?'selected':''}" data-diff="easy">简单<span class="diff-desc">教程友好 · 时间×0.8</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='normal'?'selected':''}" data-diff="normal">普通<span class="diff-desc">标准体验 · 时间×1.0</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='hard'?'selected':''}" data-diff="hard">困难<span class="diff-desc">检索压力 · 时间×1.1</span></button>
              <button class="difficulty-btn ${gameState.difficulty==='hell'?'selected':''}" data-diff="hell">地狱<span class="diff-desc">双危重 · 时间×1.25</span></button>
            </div>
            <div class="screen-footer-actions">
              <button class="btn-primary" id="btnDiffNext">下一步</button>
              <button class="btn-secondary" id="btnDiffBack">返回</button>
            </div>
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
          <div class="menu-screen sub-screen">
            <h2 class="screen-sticky-title">选择科室</h2>
            <div class="dept-grid">${deptHtml}</div>
            <div class="screen-footer-actions">
              <button class="btn-primary" id="btnDeptNext">下一步</button>
              <button class="btn-secondary" id="btnDeptBack">返回</button>
            </div>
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
          <div class="menu-screen sub-screen">
            <h2 class="screen-sticky-title">班次确认</h2>
            <div class="briefing-card">
              <p>科室：<strong>${getDeptName(gameState.department)}</strong></p>
              <p>难度：<strong>${getDifficultyName(gameState.difficulty)}</strong></p>
              <p>班种：<strong>${shiftLabel}</strong></p>
              <p>模式：<strong>${gameState.mode === 'campaign' ? '闯关' : '无尽'} · 第${gameState.shiftNumber}班</strong></p>
            </div>
            <div class="screen-footer-actions">
              <button class="btn-primary" id="btnStartShift">开始值班</button>
              <button class="btn-secondary" id="btnBriefBack">返回</button>
            </div>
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
              ${(gameState.successfulSurgeries > 0 || gameState.wrongSurgeries > 0 || gameState.redundantSurgeries > 0) ? `<p style="font-size:12px;color:var(--muted);">手术记录：成功 ${gameState.successfulSurgeries || 0} 台${gameState.wrongSurgeries > 0 ? ' · 失误 ' + gameState.wrongSurgeries + ' 台' : ''}${gameState.redundantSurgeries > 0 ? ' · 重复 ' + gameState.redundantSurgeries + ' 台' : ''}</p>` : ''}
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
            const prevScrollEl = document.getElementById('narrativeScroll');
            if (prevScrollEl) {
                mobileUIState.lastScrollTop = prevScrollEl.scrollTop || 0;
            }
            const shiftLabel = gameState.shiftType === 'day' ? '白班' : '夜班';
            const deptName = getDeptName(gameState.department);
            const p = getSelectedPatient();
            if (!p) {
                mobileUIState.drawerOpen = false;
            }
            const compact = isCompactViewport();
            const drawerActive = Boolean(p && mobileUIState.drawerOpen);
            const isFreshOpen = compact && drawerActive && !mobileUIState.lastRenderedDrawerOpen;
            const isPatientSwitch = compact && drawerActive && mobileUIState.lastRenderedDrawerOpen &&
                mobileUIState.lastRenderedPatientId && mobileUIState.lastRenderedPatientId !== p?.uid;

            let narrativeHtml = '';
            if (p) {
                const isOutpatientOrER = !!(p.slotKey && p.slotKey.startsWith('op-'));
                const inSurgery = Boolean(p.inSurgery && p.surgeryState);
                const lockAttr = inSurgery ? 'disabled' : '';
                const surgeryEligibility = typeof getSurgeryEligibility === 'function'
                    ? getSurgeryEligibility(p)
                    : { allowed: false, reason: 'needs_admission' };
                const surgerySoftDisabled = !inSurgery && surgeryEligibility.reason === 'needs_admission';
                const surgeryBtnClass = `btn-secondary${surgerySoftDisabled ? ' btn-soft-disabled' : ''}`;
                const surgeryBtnAttr = inSurgery
                    ? 'disabled'
                    : (surgerySoftDisabled ? 'data-soft-disabled="true"' : '');
                const surgeryBtnTitle = inSurgery
                    ? '患者正在手术中'
                    : (surgerySoftDisabled ? '门诊患者需先收治入院，再安排手术' : '结合病情预约手术');
                const surgeryBannerHtml = inSurgery
                    ? `<div class="surgery-status-banner">正在进行「${escapeHtml(p.surgeryState.displayName)}」手术 · 预计 ${formatTime(p.surgeryState.completeAt)} 返回原床位（手术期间暂停危重倒计时并锁定常规操作）</div>`
                    : '';
                const surgeryHistoryHtml = Array.isArray(p.surgeryHistory) && p.surgeryHistory.length > 0
                    ? `<div class="info-block"><h4>手术记录</h4>${p.surgeryHistory.map((item) => {
                        const outcomeTag = item.outcome === 'success'
                            ? '（术后好转）'
                            : (item.outcome === 'redundant' ? '（重复手术）' : '（术后恶化/无指征）');
                        return `<p>· ${escapeHtml(item.displayName)}${outcomeTag}</p>`;
                    }).join('')}</div>`
                    : '';
                const criticalCountdownHtml = p.critical && !p.stabilized
                    ? (inSurgery
                        ? `<div style="font-size:12px;color:var(--active-text);font-weight:700;">危重 · 手术中（倒计时已暂停，剩余约 ${Math.max(0, Math.ceil(p.deathCountdown || 0))} 分钟）</div>`
                        : `<div style="font-size:12px;color:var(--danger);font-weight:700;">危重 · 剩余约 ${Math.max(0, Math.ceil(p.deathCountdown || 0))} 分钟</div>`)
                    : '';
                const exitActionBtn = isOutpatientOrER
                    ? `<button class="btn-exit-full btn-finish-diag" id="btnFinishDiagnosis" ${lockAttr}>结束诊断</button>`
                    : `<button class="btn-exit-full btn-discharge-full" id="btnDischarge" ${lockAttr}>办理出院</button>`;
                narrativeHtml = `
          <div class="drawer-chrome" id="drawerChrome">
            <div class="drawer-handle-area" aria-hidden="true"><span class="drawer-grabber"></span></div>
            <div class="drawer-bar">
              <span class="drawer-slot-badge">${escapeHtml(getSlotLabel(p.slotKey))}</span>
              <span class="drawer-bar-name">${escapeHtml(p.name)} · ${p.age}岁${p.sex==='male'?'男':'女'}</span>
              <button class="drawer-close-btn" id="btnCloseDrawer" type="button" aria-label="收起患者详情">×</button>
            </div>
          </div>
          <div class="narrative-scroll ${isPatientSwitch ? 'patient-switching' : ''}" id="narrativeScroll">
            <div class="narrative-meta">
              ${inSurgery ? '<span class="narrative-pill pill-surgery">手术中</span>' : ''}
              ${p.critical?'<span class="narrative-pill pill-critical">危重</span>':''}
              ${p.severityTier>=4&&!p.critical?'<span class="narrative-pill pill-severe">病重</span>':''}
              ${p.isReturned?'<span class="narrative-pill pill-returned">恶化返院</span>':''}
              <span class="narrative-pill pill-info">${p.label}</span>
            </div>
            <div class="narrative-title">${p.name} · ${p.age}岁${p.sex==='male'?'男':'女'}</div>
            ${surgeryBannerHtml}
            <div class="narrative-quote">${p.caseData.patientStatement || p.caseData.chiefComplaint}</div>
            <div class="info-block"><h4>病历</h4><p>${p.caseData.medicalRecord}</p></div>
            <div class="info-block"><h4>患者自述</h4><p>${p.caseData.patientStatement}</p></div>
            ${p.hasSeenPhysicalExam?'<div class="info-block"><h4>查体</h4><p>'+p.caseData.physicalExam+'</p></div>':`<button class="btn-ghost" id="btnPhysicalExam" style="font-size:12px;" ${lockAttr}>查体（10分钟）</button>`}
            ${p.examsDone.length>0?'<div class="info-block"><h4>检查结果</h4>' + p.examsDone.map(e=>'<p>· '+e.displayName+'：'+e.result+'</p>').join('') + '</div>':''}
            ${p.diagnosisId?'<div class="info-block"><h4>诊断</h4><p>' + (p.caseData.diagnosisOptions.find(d=>d.id===p.diagnosisId)?.label||p.diagnosisId) + (p.diagnosisCorrect===true?'（已确认）':'（有误）') + '</p></div>':''}
            ${surgeryHistoryHtml}
            <div class="complexity-display">复杂度 ${p.complexity}</div>
            ${criticalCountdownHtml}
          </div>
          <div class="action-buttons ${isFreshOpen ? 'actions-entering' : ''}" id="patientActionButtons">
            <button class="btn-secondary" id="btnExam" ${lockAttr}>开具检查</button>
            <button class="btn-secondary" id="btnDiag" ${lockAttr}>开具诊断</button>
            <button class="btn-secondary" id="btnDrug" ${lockAttr}>用药</button>
            <button class="btn-secondary" id="btnDevice" ${lockAttr}>仪器</button>
            <button class="btn-secondary" id="btnConsult" disabled>会诊</button>
            <button class="${surgeryBtnClass}" id="btnSurgery" ${surgeryBtnAttr} title="${surgeryBtnTitle}">预约手术</button>
            <button class="btn-ghost" id="btnFullChart">查看完整病历</button>
            <button class="btn-ghost" id="btnTransfer" ${lockAttr}>收治入院/转床</button>
            ${exitActionBtn}
          </div>`;
            } else {
                narrativeHtml = `<div class="narrative-scroll" id="narrativeScroll">
          <div class="narrative-title">请选择患者</div>
          <div class="info-block"><p>点击右侧诊室/病床格子查看患者详情并处理。</p></div>
        </div>`;
            }
            const opIndices = gameState.shiftType === 'night' ? [1, 2] : [1, 2, 3, 4, 5, 6];
            const notifHtml = '<div class="notification-stack" id="notifStack" aria-live="polite"></div>';
            const drawerStateClass = drawerActive
                ? (isFreshOpen ? 'drawer-entering' : 'drawer-open')
                : '';
            const backdropStateClass = drawerActive && !isFreshOpen ? 'open' : '';
            const dockHiddenInitial = compact && drawerActive && !isFreshOpen;
            if (compact && drawerActive) {
                mobileUIState.moreMenuOpen = false;
            }

            container.innerHTML = `
        <div class="game-shell">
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
            <div class="drawer-backdrop ${backdropStateClass}" id="drawerBackdrop" aria-hidden="true"></div>
            <div class="left-narrative ${drawerStateClass}" id="leftNarrative" role="${compact ? 'dialog' : 'region'}" aria-label="患者诊疗详情">${narrativeHtml}</div>
            <div class="right-slots">
              <div class="slot-section"><h3>${gameState.shiftType === 'night' ? '急诊留观' : '门诊'}</h3><div class="slot-grid ${gameState.shiftType === 'night' ? 'night-op-grid' : ''}">${opIndices.map(i=>renderSlotCell('op-'+String(i).padStart(2,'0'), getPatientBySlot('op-'+String(i).padStart(2,'0')), i)).join('')}</div></div>
              <div class="slot-section"><h3>病房</h3><div class="slot-grid">${[1,2,3,4,5,6].map(i=>renderSlotCell('wd-'+String(i).padStart(2,'0'), getPatientBySlot('wd-'+String(i).padStart(2,'0')), i)).join('')}</div></div>
            </div>
          </div>
          <div class="hud-bottom-dock ${dockHiddenInitial ? 'dock-hidden' : ''}" id="hudBottomDock" ${dockHiddenInitial ? 'aria-hidden="true"' : ''}>
            <div class="bottom-rating-bar">
              <div class="rating-track-wrap">
                <div class="rating-track"><div class="rating-pointer" id="ratingPointer"></div></div>
                <div class="rating-scale"><span>100</span><span>50</span><span>0</span><span>−50</span><span>−100</span></div>
              </div>
              <div class="rating-current" id="ratingCurrent">当前 +100</div>
            </div>
            <div class="hud-more-control" id="hudMoreControl">
              <div class="hud-more-menu ${mobileUIState.moreMenuOpen ? 'open' : ''}" id="hudMoreMenu" role="menu">
                <button class="btn-secondary hud-menu-item" id="btnStandby15" role="menuitem" ${gameState.overtimeActive ? 'disabled' : ''}>待命15分钟</button>
                <button class="btn-secondary hud-menu-item" id="btnStandby30" role="menuitem" ${gameState.overtimeActive ? 'disabled' : ''}>待命30分钟</button>
                <button class="btn-ghost hud-menu-item hud-menu-leave" id="btnMenuLeave" role="menuitem">离开</button>
              </div>
              <button class="mobile-more-trigger ${mobileUIState.moreMenuOpen ? 'open' : ''}" id="btnMobileMore" type="button" aria-label="更多操作（待命与离开）" aria-haspopup="menu" aria-expanded="${mobileUIState.moreMenuOpen ? 'true' : 'false'}">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
                  <circle cx="5" cy="12" r="2.2"></circle>
                  <circle cx="12" cy="12" r="2.2"></circle>
                  <circle cx="19" cy="12" r="2.2"></circle>
                </svg>
              </button>
            </div>
          </div>
        </div>`;

            document.querySelectorAll('.slot-cell').forEach(el => {
                el.addEventListener('click', () => {
                    const key = el.dataset.slot;
                    const pat = getPatientBySlot(key);
                    if (pat) selectPatient(pat.uid, key);
                });
            });

            const drawer = document.getElementById('leftNarrative');
            const backdrop = document.getElementById('drawerBackdrop');
            const bottomDock = document.getElementById('hudBottomDock');
            const scrollEl = document.getElementById('narrativeScroll');
            if (scrollEl && p && mobileUIState.lastRenderedPatientId === p.uid) {
                scrollEl.scrollTop = mobileUIState.lastScrollTop || 0;
            }
            if (backdrop) {
                backdrop.addEventListener('click', () => closeMobileDrawer(false));
            }
            const btnCloseDrawer = document.getElementById('btnCloseDrawer');
            if (btnCloseDrawer) {
                btnCloseDrawer.addEventListener('click', () => closeMobileDrawer(false));
            }
            if (compact && drawerActive) {
                attachDrawerDragGesture(drawer, backdrop, scrollEl, bottomDock);
            }
            if (isFreshOpen && drawer && typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(() => {
                    drawer.classList.remove('drawer-entering');
                    drawer.classList.add('drawer-open');
                    if (backdrop && backdrop.classList) backdrop.classList.add('open');
                    if (bottomDock && bottomDock.classList) {
                        bottomDock.classList.add('dock-hidden');
                        if (typeof bottomDock.setAttribute === 'function') {
                            bottomDock.setAttribute('aria-hidden', 'true');
                        }
                    }
                });
            }

            if (p) {
                document.getElementById('btnExam').addEventListener('click', () => openExamModal(p.uid));
                document.getElementById('btnDiag').addEventListener('click', () => openDiagnosisModal(p.uid));
                document.getElementById('btnDrug').addEventListener('click', () => openDrugModal(p.uid));
                document.getElementById('btnDevice').addEventListener('click', () => openDeviceModal(p.uid));
                document.getElementById('btnConsult').addEventListener('click', () => openConsultModal(p.uid));
                const btnSurgery = document.getElementById('btnSurgery');
                if (btnSurgery) {
                    btnSurgery.addEventListener('click', () => openSurgeryModal(p.uid));
                }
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

            const btnMobileMore = document.getElementById('btnMobileMore');
            if (btnMobileMore) {
                btnMobileMore.addEventListener('click', (event) => {
                    event.stopPropagation();
                    setMobileMoreMenuOpen(!mobileUIState.moreMenuOpen);
                });
            }
            document.getElementById('btnStandby15').addEventListener('click', () => {
                setMobileMoreMenuOpen(false);
                standbyTime(15);
            });
            document.getElementById('btnStandby30').addEventListener('click', () => {
                setMobileMoreMenuOpen(false);
                standbyTime(30);
            });
            document.getElementById('btnMenuLeave').addEventListener('click', () => {
                setMobileMoreMenuOpen(false);
                if (confirm('确定提前离岗？未处理的危重患者可能导致严重后果。')) {
                    endShift(true);
                }
            });

            mobileUIState.lastRenderedDrawerOpen = drawerActive;
            mobileUIState.lastRenderedPatientId = p ? p.uid : null;

            updateShiftRatingDisplay();
            renderNotifications();
            attachAbbrevTipListeners();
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
            const inSurgery = Boolean(patient.inSurgery && patient.surgeryState);
            if (inSurgery) extraClass += ' in-surgery-slot';
            if (patient.critical && !patient.stabilized && !inSurgery) extraClass += ' critical-flash';
            if (patient.isReturned) extraClass += ' returned-slot';
            if (isSelected) extraClass += ' selected';
            const slotSubtitle = inSurgery
                ? `预计 ${formatTime(patient.surgeryState.completeAt)} 回床`
                : patient.label;
            const surgeryBadgeHtml = inSurgery ? '<span class="slot-surgery-badge">手术中</span>' : '';
            return `<div class="slot-cell ${extraClass}" data-slot="${slotKey}" title="${patient.name} · ${slotSubtitle}">
        ${surgeryBadgeHtml}
        <span class="slot-face">${faceSvg}</span>
        <span class="slot-name">${patient.name}</span>
        <span class="slot-label">${slotSubtitle}</span>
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
            gameState.successfulSurgeries = 0;
            gameState.wrongSurgeries = 0;
            gameState.redundantSurgeries = 0;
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
            resetMobileUIState();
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

        if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
            document.addEventListener('click', (event) => {
                if (!mobileUIState.moreMenuOpen) return;
                const inside = event.target && typeof event.target.closest === 'function'
                    ? event.target.closest('#hudMoreControl')
                    : null;
                if (!inside) {
                    setMobileMoreMenuOpen(false);
                }
            });
            document.addEventListener('keydown', (event) => {
                if (event.key !== 'Escape') return;
                if (mobileUIState.moreMenuOpen) {
                    setMobileMoreMenuOpen(false);
                    return;
                }
                const modal = document.getElementById('modalContainer');
                if (modal && modal.innerHTML) return;
                if (mobileUIState.drawerOpen && isCompactViewport()) {
                    closeMobileDrawer(false);
                }
            });
        }

// ========== 从外部数据文件加载病例 ==========
