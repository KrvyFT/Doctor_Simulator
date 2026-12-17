        function getRawShiftRating() {
            const activePatients = gameState.patients.filter(p => p.status === 'active');
            const mistakePenalty = -6 * gameState.wrongDiagnoses - 5 * gameState.wrongTreatments;
            const deathPenalty = -18 * gameState.deaths;
            const unstablePenalty = gameState.unstablePrognosisCount > 0 ? -10 : 0;
            const consultRelief = Math.min(12, 4 * gameState.successfulConsults);
            const careBonus = Math.min(15, 5 * gameState.stabilizedCriticals);
            const completenessAdjustment = Number(gameState.completenessRatingDelta || 0);
            if (activePatients.length === 0) {
                const rawEmpty = 100 + mistakePenalty + deathPenalty + unstablePenalty +
                    consultRelief + careBonus + completenessAdjustment;
                return Math.round(rawEmpty);
            }
            const avgComplexity = activePatients.reduce((sum, p) => sum + (p.complexity || 0), 0) / activePatients
                .length;
            const occupancy = Math.min(1, activePatients.length / gameState.slotCap);
            const load = avgComplexity * (0.55 + 0.45 * occupancy);
            const timePressure = -Math.floor(occupancy * 15);
            const raw = 100 + load + timePressure + mistakePenalty + deathPenalty + unstablePenalty + consultRelief +
                careBonus + completenessAdjustment;
            return Math.round(raw);
        }

        function calculateShiftRating() {
            gameState.shiftRating = Math.max(-100, Math.min(100, getRawShiftRating()));
            return gameState.shiftRating;
        }

        function updateShiftRatingDisplay() {
            const rating = gameState.shiftRating ?? 100;
            const percent = ((100 - rating) / 200) * 100;
            const pointer = document.getElementById('ratingPointer');
            if (pointer) {
                pointer.style.left = `${percent}%`;
            }
            const label = document.getElementById('ratingCurrent');
            if (label) {
                label.textContent = `当班 ${rating > 0 ? '+' : ''}${rating}`;
            }
        }

        // ========== TIME & PATIENT PROGRESSION ==========
        function getActionMinutes(minutes) {
            return Math.ceil(minutes * getTimeMultiplier(gameState.difficulty) / 5) * 5;
        }

        function advanceTime(deltaMinutes, actionType) {
            const adjustedDelta = getActionMinutes(deltaMinutes);
            const oldMinutes = gameState.gameMinutes;
            let newMinutes = oldMinutes + adjustedDelta;

            // check overtime
            if (gameState.overtimeActive) {
                const overtimeLimit = gameState.endMinutes + 60;
                if (newMinutes > overtimeLimit) newMinutes = overtimeLimit;
            } else {
                if (newMinutes >= gameState.endMinutes) {
                    // check if critical unstable -> overtime (patients currently in surgery settle at handoff)
                    const criticalUnstable = gameState.patients.some(p => p.status === 'active' && p.critical &&
                        !p.stabilized && !p.inSurgery);
                    if (criticalUnstable && actionType !== 'standby') {
                        gameState.overtimeActive = true;
                        gameState.overtimeMinutes = Math.min(60, newMinutes - gameState.endMinutes);
                        newMinutes = gameState.endMinutes;
                    } else {
                        newMinutes = gameState.endMinutes;
                    }
                }
            }
            const actualDelta = newMinutes - oldMinutes;
            gameState.gameMinutes = newMinutes;

            processScheduledEvents();

            // tick patients
            tickPatients(actualDelta);
            calculateShiftRating();
            updateShiftRatingDisplay();
            renderHUD();
            renderNotifications();

            // check end of shift
            if (gameState.gameMinutes >= gameState.endMinutes && !gameState.overtimeActive) {
                const criticalUnstable = gameState.patients.some(p => p.status === 'active' && p.critical && !p
                    .stabilized && !p.inSurgery);
                if (criticalUnstable) {
                    gameState.overtimeActive = true;
                    pushNotification('change', null, null, '已进入加班：仍有危重患者在抢救');
                } else {
                    endShift();
                }
            } else if (gameState.overtimeActive && gameState.gameMinutes >= gameState.endMinutes + 60) {
                // overtime over
                const criticalUnstable = gameState.patients.some(p => p.status === 'active' && p.critical && !p
                    .stabilized);
                if (criticalUnstable) {
                    gameState.unstablePrognosisCount++;
                }
                endShift();
            }

            // check deaths
            checkDeathsAndFailures();
            if (gameState.screen === 'game') saveGame();
        }

        function tickPatients(delta) {
            gameState.patients.forEach(p => {
                if (p.status === 'discharged') {
                    if (p.postDischargeMonitor && p.postDischargeMonitor.active && delta > 0) {
                        const monitorDelta = Math.max(
                            0,
                            Math.min(delta, gameState.gameMinutes - (p.postDischargeMonitor.dischargedAt ?? gameState.gameMinutes))
                        );
                        if (monitorDelta > 0) {
                            const outcome = GameScoring.advancePostDischargeMonitor(
                                p.postDischargeMonitor,
                                monitorDelta
                            );
                            if (outcome.triggered) {
                                returnDischargedPatientToHospital(p, p.postDischargeMonitor);
                            }
                        }
                    }
                    return;
                }
                const patientDelta = Math.max(0, Math.min(delta, gameState.gameMinutes - (p.spawnMinutes ?? gameState.startMinutes)));
                if (p.status === 'waiting') {
                    p.waitTimer = (p.waitTimer || 0) + patientDelta;
                    if (p.waitTimer > 30 && !p.critical && p.severityTier < 3 && Math.random() < 0.18) {
                        p.status = 'discharged_ama';
                        p.slotKey = null;
                        gameState.leftAgainstAdvice++;
                        pushNotification('change', p.uid, null, p.name + ' 候诊超时离院');
                    }
                    return;
                }
                if (p.status !== 'active') return;
                if (p.inSurgery) return;

                if (!p.critical && p.caseData?.canBecomeCritical && !p.stabilized && !p.criticalPrevented) {
                    const factor = getDeteriorationMultiplier(gameState.difficulty) *
                        (p.treatOutcome === 'worsened' ? 1.6 : 1) *
                        (p.diagnosisCorrect === false ? 1.25 : 1);
                    p.criticalProgressionTimer = (p.criticalProgressionTimer ??
                        Math.max(20, (p.caseData.deteriorationInterval || 50) * 0.8)) - patientDelta * factor;
                    if (p.criticalProgressionTimer <= 0) {
                        p.critical = true;
                        p.severityTier = 5;
                        p.complexity = Math.max(-100, Math.min(-91, (p.complexity || -75) - 12));
                        p.faceId = 'F6';
                        p.deathCountdown = getDeathCountdown(gameState.difficulty);
                        p.countdownNotified = false;
                        pushNotification('change', p.uid, p.slotKey, p.label + ' 已转为危重，需立即处理');
                    }
                }

                // deterioration
                if (p.critical || p.unstable) {
                    p.deteriorationTimer = (p.deteriorationTimer || 50) - patientDelta * getDeteriorationMultiplier(gameState
                        .difficulty);
                    if (p.deteriorationTimer <= 0) {
                        p.deteriorationTimer = (p.critical ? 35 : 50) / Math.max(0.5, getDeteriorationMultiplier(
                            gameState.difficulty));
                        if (p.severityTier < 5) {
                            p.severityTier = Math.min(5, p.severityTier + 1);
                            p.complexity = Math.max(-100, (p.complexity || 0) + (p.caseData
                                ?.deteriorationStep || -12));
                            if (p.caseData?.faceProgression) {
                                const fp = p.caseData.faceProgression;
                                const cp = p.caseData.complexityProgression;
                                if (cp && p.complexity <= cp[1]) p.faceId = fp[2] || fp[1];
                                else if (cp && p.complexity <= cp[0]) p.faceId = fp[1] || fp[0];
                            }
                            pushNotification('change', p.uid, p.slotKey, p.label + '，病情加重');
                        }
                        if (p.severityTier >= 5 && p.critical && !p.stabilized) {
                            if (!p.deathCountdown || p.deathCountdown <= 0) {
                                p.deathCountdown = getDeathCountdown(gameState.difficulty);
                            }
                        }
                    }
                }
                // death countdown
                if (p.critical && !p.stabilized && p.status === 'active') {
                    if (p.deathCountdown !== undefined && p.deathCountdown !== null && p.deathCountdown > 0) {
                        // only decrease if not selected (simplified: always decrease when time passes)
                        p.deathCountdown -= patientDelta;
                        if (p.deathCountdown <= 20 && p.deathCountdown > 0 && !p.countdownNotified) {
                            p.countdownNotified = true;
                            pushNotification('change', p.uid, p.slotKey, '危重 · 剩余约 ' + Math.ceil(p
                                .deathCountdown) + ' 分钟');
                        }
                        if (p.deathCountdown <= 0) {
                            p.status = 'deceased';
                            gameState.deaths++;
                            gameState.totalDeaths++;
                            if (p.critical) {
                                gameState.criticalDeaths++;
                            }
                            pushNotification('change', p.uid, p.slotKey, p.name + ' 不幸去世');
                            if (typeof audioEngine !== 'undefined' && typeof audioEngine.triggerErrorMusic === 'function') {
                                audioEngine.triggerErrorMusic();
                            }
                            renderHUD();
                            checkDeathsAndFailures();
                        }
                    }
                }
            });
            // Scheduled events run before patients tick, so a legacy follow-up that
            // became due inside an open monitoring window was deferred instead of
            // spawning a clone. Resolve those now: the monitor of the same discharge
            // cycle has advanced for this step and may have recalled the original.
            resolveDeferredFollowups();
            // check waiting queue
            assignWaitingPatients();
        }

        function assignWaitingPatients() {
            if (gameState.waitingQueue.length === 0) return;
            const newQueue = [];
            gameState.waitingQueue.forEach(pid => {
                const p = gameState.patients.find(pp => pp.uid === pid);
                if (!p || p.status !== 'waiting') return;
                const freeSlot = findFreeSlot(
                    p.needsAdmission || p.critical,
                    gameState.shiftType === 'night' && !p.needsAdmission && !p.critical
                );
                if (freeSlot) {
                    p.slotKey = freeSlot;
                    p.status = 'active';
                    pushNotification('admit', p.uid, p.slotKey, p.label + ' 已入格');
                } else {
                    newQueue.push(pid);
                }
            });
            gameState.waitingQueue = newQueue;
        }

        function findFreeSlot(preferWard, allowObservationFallback = false) {
            const opCount = gameState.shiftType === 'night' ? 2 : 6;
            if (!preferWard) {
                for (let i = 1; i <= opCount; i++) {
                    const key = 'op-' + String(i).padStart(2, '0');
                    if (!gameState.patients.some(p => p.slotKey === key && p.status === 'active')) return key;
                }
            }
            for (let i = 1; i <= 6; i++) {
                const key = 'wd-' + String(i).padStart(2, '0');
                if (!gameState.patients.some(p => p.slotKey === key && p.status === 'active')) return key;
            }
            if (preferWard && allowObservationFallback) {
                for (let i = 1; i <= opCount; i++) {
                    const key = 'op-' + String(i).padStart(2, '0');
                    if (!gameState.patients.some(p => p.slotKey === key && p.status === 'active')) return key;
                }
            }
            return null;
        }

        function checkDeathsAndFailures() {
            if (gameState.mode === 'endless') {
                if (gameState.criticalDeaths >= 3) {
                    gameState.screen = 'endless_fail';
                    gameState.activeRunSnapshot = null;
                    saveGame();
                    renderScreen();
                }
            } else if (gameState.mode === 'campaign') {
                const shiftDeaths = gameState.patients.filter(p => p.status === 'deceased' && p.critical).length;
                if (shiftDeaths >= 2) {
                    gameState.screen = 'campaign_fail';
                    gameState.activeRunSnapshot = null;
                    saveGame();
                    renderScreen();
                }
            }
        }

        function endShift(endedEarly = false) {
            if (gameState.screen !== 'game') return;
            if (typeof settlePendingSurgeriesForHandoff === 'function') {
                settlePendingSurgeriesForHandoff();
            }
            gameState.endedEarly = !!endedEarly;
            gameState.screen = 'handoff';
            // calculate score
            calculateScore();
            if (!gameState.endedEarly) recordCampaignProgress();
            saveEndlessBest();
            writeHandoffTips();
            gameState.activeRunSnapshot = null;
            if (typeof audioEngine !== 'undefined' && typeof audioEngine.clearErrorMusic === 'function') {
                audioEngine.clearErrorMusic();
            }
            saveGame();
            renderScreen();
        }

        function getScoreMultiplier() {
            const difficulty = getDifficultyMultiplier(gameState.difficulty);
            return gameState.usedHintsThisShift || gameState.runFlags.usedHints ? difficulty * 0.55 : difficulty;
        }

        function calculateScore() {
            const raw = 1000 +
                50 * gameState.correctDiagnoses +
                40 * gameState.correctTreatments +
                30 * gameState.stabilizedCriticals +
                20 * gameState.successfulConsults -
                80 * gameState.wrongDiagnoses -
                60 * gameState.wrongTreatments -
                200 * gameState.deaths -
                30 * gameState.leftAgainstAdvice -
                30 * gameState.unstableDischarges -
                30 * gameState.harmfulExtras -
                10 * gameState.suboptimalExtras +
                Number(gameState.completenessScoreDelta || 0) +
                GameScoring.getReturnHospitalPenalty(gameState.returnHospitalCount) +
                GameScoring.getSurgeryScoreDelta(gameState) +
                Math.floor(gameState.shiftRating || 0);
            gameState.score = Math.floor(raw * getScoreMultiplier());
            if (gameState.score < 0) gameState.score = 0;
            return gameState.score;
        }

        function getStarRating(score) {
            const diff = gameState.difficulty;
            const thresholds = diff === 'easy' ? [400, 700, 900] : [500, 700, 900];
            if (score >= thresholds[2]) return 3;
            if (score >= thresholds[1]) return 2;
            if (score >= thresholds[0]) return 1;
            return 0;
        }

        function recordCampaignProgress() {
            if (gameState.mode !== 'campaign') return;
            const criticalDeathsThisShift = gameState.patients.filter(p =>
                p.status === 'deceased' && p.critical
            ).length;
            if (criticalDeathsThisShift >= 2) return;
            const levelId = 'L' + String(gameState.shiftNumber).padStart(2, '0');
            const stars = getStarRating(gameState.score);
            const previousStars = Number(gameState.levelStars[levelId]) || 0;
            gameState.levelStars[levelId] = Math.max(previousStars, stars);
            if (gameState.shiftNumber < 8) {
                const nextLevelId = 'L' + String(gameState.shiftNumber + 1).padStart(2, '0');
                gameState.unlockedLevels = Array.from(new Set([
                    ...(gameState.unlockedLevels || []),
                    nextLevelId
                ])).sort((a, b) => a.localeCompare(b, 'zh-CN', { numeric: true }));
            }
        }

        function saveEndlessBest() {
            if (gameState.mode === 'endless') {
                gameState.endlessBestShifts = Math.max(gameState.endlessBestShifts || 0, gameState.shiftNumber);
                saveGame();
            }
        }

        function writeHandoffTips() {
            const tips = [];
            gameState.patients.forEach(p => {
                if (p.caseData?.handoffTip && !tips.includes(p.caseData.handoffTip)) {
                    tips.push(p.caseData.handoffTip);
                }
            });
            gameState.handoffTips = tips.slice(0, 3);
        }

        // ========== PATIENT OPERATIONS ==========
