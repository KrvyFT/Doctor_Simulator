        function performPhysicalExam(patientId) {
            const p = gameState.patients.find(pp => pp.uid === patientId);
            if (!p || p.inSurgery) return;
            p.hasSeenPhysicalExam = true;
            advanceTime(10, 'exam');
            pushNotification('lab', p.uid, p.slotKey, '查体完成');
            if (gameState.screen === 'game') saveGame();
            renderHUD();
            if (typeof notifyTutorialAction === 'function') {
                notifyTutorialAction('physical_exam', { patientId });
            }
        }

        function standbyTime(minutes) {
            if (gameState.overtimeActive) return;
            const adjusted = Math.ceil((minutes * getTimeMultiplier(gameState.difficulty)) / 5) * 5;
            const actualDelta = Math.min(adjusted, gameState.endMinutes - gameState.gameMinutes);
            if (actualDelta <= 0) {
                endShift();
                return;
            }
            // hard/hell: random emergency
            if ((gameState.difficulty === 'hard' || gameState.difficulty === 'hell') && actualDelta > 0) {
                const chance = actualDelta / 15 * 0.25;
                if (Math.random() < chance) {
                    spawnRandomPatient({ allowVariant: true });
                }
            }
            advanceTime(minutes, 'standby');
        }

        function buildActiveRunSnapshot() {
            return {
                mode: gameState.mode,
                difficulty: gameState.difficulty,
                department: gameState.department,
                shiftNumber: gameState.shiftNumber,
                shiftType: gameState.shiftType,
                gameMinutes: gameState.gameMinutes,
                startMinutes: gameState.startMinutes,
                endMinutes: gameState.endMinutes,
                slotCap: gameState.slotCap,
                patients: gameState.patients,
                selectedPatientId: gameState.selectedPatientId,
                notifications: gameState.notifications,
                extractedNotifId: gameState.extractedNotifId,
                shiftRating: gameState.shiftRating,
                score: gameState.score,
                criticalDeaths: gameState.criticalDeaths,
                wrongDiagnoses: gameState.wrongDiagnoses,
                wrongTreatments: gameState.wrongTreatments,
                deaths: gameState.deaths,
                leftAgainstAdvice: gameState.leftAgainstAdvice,
                unstableDischarges: gameState.unstableDischarges,
                harmfulExtras: gameState.harmfulExtras,
                suboptimalExtras: gameState.suboptimalExtras,
                correctDiagnoses: gameState.correctDiagnoses,
                correctTreatments: gameState.correctTreatments,
                stabilizedCriticals: gameState.stabilizedCriticals,
                successfulConsults: gameState.successfulConsults,
                unstablePrognosisCount: gameState.unstablePrognosisCount,
                completenessScoreDelta: gameState.completenessScoreDelta,
                completenessRatingDelta: gameState.completenessRatingDelta,
                returnHospitalCount: gameState.returnHospitalCount,
                finishedDiagnosesCount: gameState.finishedDiagnosesCount,
                successfulSurgeries: gameState.successfulSurgeries,
                wrongSurgeries: gameState.wrongSurgeries,
                redundantSurgeries: gameState.redundantSurgeries,
                handoffTips: gameState.handoffTips,
                totalDeaths: gameState.totalDeaths,
                overtimeActive: gameState.overtimeActive,
                overtimeMinutes: gameState.overtimeMinutes,
                criticalSpawned: gameState.criticalSpawned,
                usedCaseIds: Array.from(gameState.usedCaseIds),
                scheduledEvents: gameState.scheduledEvents,
                waitingQueue: gameState.waitingQueue,
                runFlags: gameState.runFlags,
                usedHintsThisShift: gameState.usedHintsThisShift
            };
        }

        function resumeActiveRun() {
            const run = gameState.activeRunSnapshot;
            if (!run || !gameState.caseDataLoaded) return;
            [
                'mode', 'difficulty', 'department', 'shiftNumber', 'shiftType',
                'gameMinutes', 'startMinutes', 'endMinutes', 'slotCap',
                'selectedPatientId', 'notifications', 'extractedNotifId',
                'shiftRating', 'score', 'criticalDeaths', 'wrongDiagnoses',
                'wrongTreatments', 'deaths', 'leftAgainstAdvice', 'unstableDischarges',
                'harmfulExtras', 'suboptimalExtras', 'correctDiagnoses',
                'correctTreatments', 'stabilizedCriticals', 'successfulConsults',
                'unstablePrognosisCount', 'completenessScoreDelta', 'completenessRatingDelta',
                'returnHospitalCount', 'finishedDiagnosesCount',
                'successfulSurgeries', 'wrongSurgeries', 'redundantSurgeries',
                'handoffTips', 'totalDeaths',
                'overtimeActive', 'overtimeMinutes', 'criticalSpawned',
                'waitingQueue'
            ].forEach(key => {
                if (run[key] !== undefined) gameState[key] = run[key];
            });
            gameState.patients = (run.patients || []).map(patient => {
                const baseCaseId = getBaseCaseId(patient);
                const savedCaseId = patient.caseId || patient.caseData?.id || baseCaseId;
                let caseData = getCaseById(baseCaseId) || patient.caseData;
                if (String(savedCaseId).includes('__v')) {
                    const originalCase = getCaseById(baseCaseId);
                    if (originalCase) {
                        caseData = makeCaseVariant(originalCase);
                        caseData.id = savedCaseId;
                        caseData.baseCaseId = baseCaseId;
                    }
                }
                return {
                    ...patient,
                    caseId: savedCaseId,
                    baseCaseId,
                    caseData,
                    drugsUsed: patient.drugsUsed || [],
                    devicesUsed: patient.devicesUsed || [],
                    drugsConfirmed: patient.drugsConfirmed === true,
                    devicesConfirmed: patient.devicesConfirmed === true,
                    consultCompleted: patient.consultCompleted === true,
                    lastTreatmentHarmfulCount: Number(patient.lastTreatmentHarmfulCount || 0),
                    lastTreatmentSuboptimalCount: Number(patient.lastTreatmentSuboptimalCount || 0),
                    completenessScored: patient.completenessScored === true,
                    completenessScoreDelta: Number(patient.completenessScoreDelta || 0),
                    completenessRatingDelta: Number(patient.completenessRatingDelta || 0),
                    lastCompletenessReport: patient.lastCompletenessReport || null,
                    postDischargeMonitor: patient.postDischargeMonitor || null,
                    returnCount: Number(patient.returnCount || 0),
                    isReturned: patient.isReturned === true,
                    inSurgery: patient.inSurgery === true,
                    surgeryState: patient.surgeryState || null,
                    surgeryResolved: patient.surgeryResolved === true,
                    unoffsetWrongSurgeries: Number(patient.unoffsetWrongSurgeries || 0),
                    lastSurgeryOutcome: patient.lastSurgeryOutcome || null,
                    surgeryHistory: Array.isArray(patient.surgeryHistory) ? patient.surgeryHistory : [],
                    sourceUid: patient.sourceUid || null,
                    dischargeCycleId: patient.dischargeCycleId || null,
                    dischargeCycleSeq: Number(patient.dischargeCycleSeq || 0),
                    followupSourceCycleId: patient.followupSourceCycleId || null
                };
            });
            gameState.usedCaseIds = new Set(run.usedCaseIds || []);
            gameState.scheduledEvents = run.scheduledEvents || [];
            // Saves written before the discharge-cycle token existed (and saves
            // carrying events whose cycleId was dropped) get their identity restored
            // here, so a pending or deferred follow-up still resolves against the
            // discharge it belongs to.
            relinkDischargeCycles();
            gameState.runFlags = run.runFlags || { usedHints: false };
            gameState.usedHintsThisShift = !!run.usedHintsThisShift;
            gameState.screen = 'game';
            applyMotionPreference();
            renderScreen();
            gameState.notifications.forEach(notification => scheduleNotifDismiss(notification.id));
        }

        // ========== RENDER ==========
