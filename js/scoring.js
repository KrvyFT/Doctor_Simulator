(function (root, factory) {
    const api = factory();
    if (typeof module === "object" && module.exports) {
        module.exports = api;
    } else {
        root.GameScoring = api;
    }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
    "use strict";

    function applyDiagnosisResult(patient, gameState, diagnosisId, correct) {
        if (!patient || !gameState) throw new TypeError("patient and gameState are required");

        // Old active-run saves have no diagnosisScored flag, but their diagnosis
        // counters were already updated when diagnosisId/diagnosisCorrect were set.
        if (patient.diagnosisScored === undefined) {
            patient.diagnosisScored =
                patient.diagnosisId != null && typeof patient.diagnosisCorrect === "boolean";
        }

        if (patient.diagnosisScored) {
            if (patient.diagnosisCorrect) {
                gameState.correctDiagnoses = Math.max(0, gameState.correctDiagnoses - 1);
            } else {
                gameState.wrongDiagnoses = Math.max(0, gameState.wrongDiagnoses - 1);
            }
        }

        patient.diagnosisId = diagnosisId;
        patient.diagnosisCorrect = Boolean(correct);
        patient.diagnosisScored = true;

        if (patient.diagnosisCorrect) {
            gameState.correctDiagnoses++;
        } else {
            gameState.wrongDiagnoses++;
        }

        return patient.diagnosisCorrect;
    }

    function isTreatmentResolved(patient) {
        if (!patient) return false;

        // Migrate active-run saves created before treatmentResolved existed.
        if (patient.treatmentResolved === undefined) {
            patient.treatmentResolved =
                patient.treatOutcome === "improved" || patient.treatOutcome === "stable";
        }
        return patient.treatmentResolved === true;
    }

    function recordTreatmentSuccess(patient, gameState) {
        if (!patient || !gameState) throw new TypeError("patient and gameState are required");
        if (isTreatmentResolved(patient)) return false;

        patient.treatmentResolved = true;
        gameState.correctTreatments++;
        return true;
    }

    function getCompletenessGrade(score) {
        if (score >= 90) return { grade: "优秀", level: "excellent", ratingDelta: 8, scoreDelta: 40 };
        if (score >= 75) return { grade: "良好", level: "good", ratingDelta: 4, scoreDelta: 20 };
        if (score >= 60) return { grade: "基本完整", level: "pass", ratingDelta: 0, scoreDelta: 0 };
        if (score >= 40) return { grade: "存在遗漏", level: "warn", ratingDelta: -6, scoreDelta: -30 };
        return { grade: "严重遗漏", level: "danger", ratingDelta: -12, scoreDelta: -60 };
    }

    // The return-hospital penalty is a final-score deduction, not a shift-rating modifier.
    // Keep the amount centralized so scoring and settlement UI cannot drift apart.
    function getReturnHospitalPenalty(returnCount) {
        const parsed = Number(returnCount);
        const count = Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : 0;
        return count === 0 ? 0 : -50 * count;
    }

    function getSeverityTierFromComplexity(complexity) {
        if (complexity >= -15) return 0;
        if (complexity >= -30) return 1;
        if (complexity >= -50) return 2;
        if (complexity >= -70) return 3;
        if (complexity >= -90) return 4;
        return 5;
    }

    function evaluateDiagnosisCompleteness(patient, options = {}) {
        if (!patient) throw new TypeError("patient is required");
        const caseData = patient.caseData || {};
        const department = options.department || caseData.department || null;
        const isOutpatientOrER = options.isOutpatientOrER !== undefined
            ? Boolean(options.isOutpatientOrER)
            : Boolean(patient.slotKey && String(patient.slotKey).startsWith("op-"));

        // 1. 查体（10 分，权重最低）
        const physicalDone = Boolean(patient.hasSeenPhysicalExam);
        const physicalScore = physicalDone ? 10 : 0;

        // 2. 检查（20 分，其次）
        const recommendedExams = Array.isArray(caseData.exams) ? caseData.exams : [];
        const examsDone = Array.isArray(patient.examsDone) ? patient.examsDone : [];
        const doneIds = new Set(examsDone.map(e => e.id));
        let examScore = 20;
        let matchedExamCount = 0;
        const missingExams = [];
        if (recommendedExams.length > 0) {
            recommendedExams.forEach(exam => {
                if (doneIds.has(exam.id)) {
                    matchedExamCount++;
                } else {
                    missingExams.push(exam.displayName || exam.id);
                }
            });
            examScore = Math.round((20 * matchedExamCount) / recommendedExams.length);
        }

        // 3. 诊断（25 分）
        let diagnosisScore = 0;
        let diagnosisStatus = "未开具诊断";
        if (patient.diagnosisId) {
            const diagOpt = (caseData.diagnosisOptions || []).find(o => o.id === patient.diagnosisId);
            const diagLabel = diagOpt ? diagOpt.label : patient.diagnosisId;
            if (patient.diagnosisCorrect === true) {
                diagnosisScore = 25;
                diagnosisStatus = `正确（${diagLabel}）`;
            } else {
                diagnosisScore = 0;
                diagnosisStatus = `诊断有误（${diagLabel}）`;
            }
        }

        // 4. 用药 / 仪器治疗（45 分，权重最高）
        const correctDrugIds = Array.isArray(caseData.correctDrugIds) ? caseData.correctDrugIds : [];
        const correctDeviceIds = Array.isArray(caseData.correctDeviceIds) ? caseData.correctDeviceIds : [];
        const decoyDrugIds = Array.isArray(caseData.decoyDrugIds) ? caseData.decoyDrugIds : [];
        const decoyDeviceIds = Array.isArray(caseData.decoyDeviceIds) ? caseData.decoyDeviceIds : [];
        const treatmentResolved = isTreatmentResolved(patient);
        let treatmentScore = 0;
        let treatmentStatus = "未完成有效治疗";

        if (treatmentResolved) {
            treatmentScore = 45;
            if (patient.treatOutcome === "stable") {
                treatmentScore = 35;
                treatmentStatus = "核心治疗正确，但含冗余/风险项";
            } else {
                const harmful = Number(patient.lastTreatmentHarmfulCount || 0);
                const suboptimal = Number(patient.lastTreatmentSuboptimalCount || 0);
                const deduction = Math.min(20, harmful * 10) + Math.min(9, suboptimal * 3);
                treatmentScore = Math.max(20, 45 - deduction);
                treatmentStatus = deduction > 0 ? "治疗有效（含多余用药/仪器）" : "治疗完整正确";
            }
        } else {
            const totalRequired = correctDrugIds.length + correctDeviceIds.length;
            const drugsUsed = Array.isArray(patient.drugsUsed) ? patient.drugsUsed : [];
            const devicesUsed = Array.isArray(patient.devicesUsed) ? patient.devicesUsed : [];
            if (totalRequired > 0 && (patient.drugsConfirmed || patient.devicesConfirmed)) {
                const hitDrugs = correctDrugIds.filter(id => drugsUsed.includes(id)).length;
                const hitDevices = correctDeviceIds.filter(id => devicesUsed.includes(id)).length;
                const totalHits = hitDrugs + hitDevices;
                const harmfulHits = drugsUsed.filter(id => decoyDrugIds.includes(id)).length +
                    devicesUsed.filter(id => decoyDeviceIds.includes(id)).length;
                if (totalHits > 0) {
                    const partial = Math.round((25 * totalHits) / totalRequired) - harmfulHits * 10;
                    treatmentScore = Math.max(0, Math.min(25, partial));
                    treatmentStatus = "仅完成部分用药/仪器治疗";
                } else {
                    treatmentStatus = "已开立但未命中有效治疗";
                }
            } else if (patient.treatOutcome === "worsened") {
                treatmentScore = 0;
                treatmentStatus = "治疗方案有误导致病情加重";
            }
        }

        const baseScore = physicalScore + examScore + diagnosisScore + treatmentScore;

        // 5. 特殊处置额外扣分（危重 / 需住院直接结束、跨科未会诊）
        const penalties = [];
        if (patient.critical && !patient.stabilized) {
            penalties.push({ reason: "危重患者未稳定即结束诊断", points: 30 });
        } else if (patient.critical && patient.stabilized && isOutpatientOrER) {
            penalties.push({ reason: "危重患者稳定后未收治入院", points: 15 });
        } else if (patient.needsAdmission && isOutpatientOrER) {
            if (!treatmentResolved || !patient.stabilized) {
                penalties.push({ reason: "需住院患者未收治入院", points: 25 });
            } else {
                penalties.push({ reason: "建议收治入院却直接离院", points: 15 });
            }
        }

        const correctDiag = (caseData.diagnosisOptions || []).find(o => o.correct);
        if (
            correctDiag &&
            correctDiag.primaryDept &&
            department &&
            correctDiag.primaryDept !== department &&
            !patient.consultCompleted
        ) {
            penalties.push({ reason: "跨科病例未完成会诊", points: 15 });
        }

        const penaltyTotal = penalties.reduce((sum, item) => sum + item.points, 0);
        const totalScore = Math.max(0, Math.min(100, baseScore - penaltyTotal));
        const gradeInfo = getCompletenessGrade(totalScore);

        return {
            patientId: patient.uid || null,
            patientName: patient.name || "未知患者",
            caseTitle: caseData.title || patient.label || "",
            totalScore,
            baseScore,
            penaltyTotal,
            grade: gradeInfo.grade,
            gradeLevel: gradeInfo.level,
            ratingDelta: gradeInfo.ratingDelta,
            scoreDelta: gradeInfo.scoreDelta,
            breakdown: [
                {
                    key: "treatment",
                    label: "用药 / 仪器治疗",
                    score: treatmentScore,
                    max: 45,
                    detail: treatmentStatus
                },
                {
                    key: "diagnosis",
                    label: "临床诊断",
                    score: diagnosisScore,
                    max: 25,
                    detail: diagnosisStatus
                },
                {
                    key: "exams",
                    label: "辅助检查",
                    score: examScore,
                    max: 20,
                    detail: recommendedExams.length > 0
                        ? `完成 ${matchedExamCount}/${recommendedExams.length} 项推荐检查` +
                            (missingExams.length ? `（遗漏：${missingExams.join("、")}）` : "")
                        : "本病例无必做检查"
                },
                {
                    key: "physical",
                    label: "体格检查",
                    score: physicalScore,
                    max: 10,
                    detail: physicalDone ? "已完成查体" : "未进行查体"
                }
            ],
            penalties
        };
    }

    function applyCompletenessScore(patient, gameState, report) {
        if (!patient || !gameState || !report) {
            throw new TypeError("patient, gameState and report are required");
        }
        if (gameState.completenessScoreDelta === undefined) gameState.completenessScoreDelta = 0;
        if (gameState.completenessRatingDelta === undefined) gameState.completenessRatingDelta = 0;

        // 同一患者若返院后再次结束诊断，替换上一次完整性奖惩，避免重复计分
        if (patient.completenessScored) {
            gameState.completenessScoreDelta -= Number(patient.completenessScoreDelta || 0);
            gameState.completenessRatingDelta -= Number(patient.completenessRatingDelta || 0);
        }

        patient.completenessScored = true;
        patient.completenessScoreDelta = report.scoreDelta;
        patient.completenessRatingDelta = report.ratingDelta;
        patient.lastCompletenessReport = report;

        gameState.completenessScoreDelta += report.scoreDelta;
        gameState.completenessRatingDelta += report.ratingDelta;

        return report;
    }

    const SEVERE_RETURN_COMPLEXITY_REDLINE = -70;
    const MAX_DETERIORATION_RETURN_PROBABILITY = 0.6;

    function computeDeteriorationReturnProbability(flags) {
        if (!flags || !flags.shouldDeteriorate) return 0;
        let probability = 0.3;
        if (flags.criticalUnstable || flags.worsened) {
            probability = 0.6;
        } else if (
            flags.admissionUnmet ||
            (!flags.treatmentResolved && (flags.diagMissing || flags.diagWrong))
        ) {
            probability = 0.55;
        } else if (!flags.treatmentResolved) {
            probability = 0.45;
        }
        return Number(Math.min(MAX_DETERIORATION_RETURN_PROBABILITY, Math.max(0, probability)).toFixed(2));
    }

    function getSurgeryScoreDelta(gameState) {
        if (!gameState) return 0;
        const ok = Number.isFinite(Number(gameState.successfulSurgeries))
            ? Math.max(0, Math.floor(Number(gameState.successfulSurgeries)))
            : 0;
        const wrong = Number.isFinite(Number(gameState.wrongSurgeries))
            ? Math.max(0, Math.floor(Number(gameState.wrongSurgeries)))
            : 0;
        const redundant = Number.isFinite(Number(gameState.redundantSurgeries))
            ? Math.max(0, Math.floor(Number(gameState.redundantSurgeries)))
            : 0;
        return 50 * ok - 60 * wrong - 30 * redundant;
    }

    function applySurgeryOutcome(patient, gameState, options = {}) {
        if (!patient || !gameState) {
            throw new TypeError("patient and gameState are required");
        }
        if (!Number.isFinite(Number(gameState.successfulSurgeries))) gameState.successfulSurgeries = 0;
        if (!Number.isFinite(Number(gameState.wrongSurgeries))) gameState.wrongSurgeries = 0;
        if (!Number.isFinite(Number(gameState.redundantSurgeries))) gameState.redundantSurgeries = 0;

        const alreadyResolved = Boolean(options.wasAlreadyResolved || patient.surgeryResolved === true);
        if (alreadyResolved) {
            gameState.redundantSurgeries++;
            patient.lastSurgeryOutcome = "redundant";
            return { kind: "redundant", scoreDelta: -30, offsetWrongCount: 0 };
        }

        if (options.correct === true) {
            const offsetWrongCount = Math.max(0, Math.floor(Number(patient.unoffsetWrongSurgeries || 0)));
            if (offsetWrongCount > 0) {
                gameState.wrongSurgeries = Math.max(0, gameState.wrongSurgeries - offsetWrongCount);
                patient.unoffsetWrongSurgeries = 0;
            }
            gameState.successfulSurgeries++;
            patient.surgeryResolved = true;
            patient.lastSurgeryOutcome = "success";
            return {
                kind: "success",
                scoreDelta: 50 + offsetWrongCount * 60,
                offsetWrongCount
            };
        }

        gameState.wrongSurgeries++;
        patient.unoffsetWrongSurgeries = Math.max(0, Math.floor(Number(patient.unoffsetWrongSurgeries || 0))) + 1;
        patient.lastSurgeryOutcome = "wrong";
        return {
            kind: options.hasSurgicalIndication ? "wrong" : "unindicated",
            scoreDelta: -60,
            offsetWrongCount: 0
        };
    }

    function createPostDischargeMonitor(patient, options = {}) {
        if (!patient) throw new TypeError("patient is required");
        const nowMinutes = Number(options.nowMinutes || 0);
        const difficultyMultiplier = Number(options.deteriorationMultiplier || 1.0);
        const source = options.source || "discharge";
        const isOutpatientOrER = Boolean(options.isOutpatientOrER);
        const surgeryStabilized = Boolean(
            patient.surgeryResolved === true &&
            patient.stabilized === true &&
            patient.lastSurgeryOutcome === "success"
        );
        const treatmentResolved = isTreatmentResolved(patient) || surgeryStabilized;
        const unstableFaceIds = ["F3", "F4", "F5", "F6", "F7"];
        const hasUnstableFace = unstableFaceIds.includes(patient.faceId) ||
            (patient.faceId === "F8" && !patient.stabilized);
        const diagMissing = !patient.diagnosisId;
        const diagWrong = Boolean(patient.diagnosisId && patient.diagnosisCorrect === false);
        const criticalUnstable = Boolean(patient.critical && !patient.stabilized);
        const admissionUnmet = Boolean(patient.needsAdmission && isOutpatientOrER && !patient.stabilized);
        const worsened = patient.treatOutcome === "worsened" || patient.lastSurgeryOutcome === "wrong";

        let riskPerMin = 0;
        if (criticalUnstable) riskPerMin += 3.5;
        if (worsened) riskPerMin += 2.8;
        if (!treatmentResolved) riskPerMin += 2.2;
        if (diagWrong) riskPerMin += 1.4;
        else if (diagMissing) riskPerMin += 1.0;
        if (admissionUnmet) riskPerMin += 1.6;
        if (patient.canBecomeCritical && !patient.criticalPrevented && !patient.stabilized) {
            riskPerMin += 1.0;
        }
        if ((hasUnstableFace || (patient.severityTier || 0) >= 3) && !treatmentResolved && !patient.stabilized) {
            riskPerMin += 1.0;
        }

        const shouldDeteriorate = riskPerMin > 0 && !(
            (treatmentResolved && patient.diagnosisCorrect === true && !criticalUnstable && !admissionUnmet && !worsened) ||
            (surgeryStabilized && !criticalUnstable && !admissionUnmet && !diagWrong)
        );
        const diffScale = Math.max(0.75, difficultyMultiplier);
        const deteriorationRatePerMin = shouldDeteriorate
            ? Number((riskPerMin * diffScale).toFixed(2))
            : 0;
        const returnProbability = computeDeteriorationReturnProbability({
            shouldDeteriorate,
            criticalUnstable,
            worsened,
            admissionUnmet,
            treatmentResolved,
            diagMissing,
            diagWrong
        });
        const baselineComplexity = Number(patient.complexity ?? -20);
        const baselineSeverityTier = Number(
            patient.severityTier ?? getSeverityTierFromComplexity(baselineComplexity)
        );

        return {
            active: true,
            source,
            dischargedAt: nowMinutes,
            windowMinutes: 5,
            elapsedMinutes: 0,
            baselineComplexity,
            baselineSeverityTier,
            baselineCritical: Boolean(patient.critical),
            currentComplexity: baselineComplexity,
            currentSeverityTier: baselineSeverityTier,
            currentCritical: Boolean(patient.critical),
            canBecomeCritical: Boolean(patient.canBecomeCritical && !patient.criticalPrevented),
            stabilizedAtDischarge: Boolean(patient.stabilized),
            shouldDeteriorate,
            deteriorationRatePerMin,
            returnProbability,
            returnRolled: false,
            returnRoll: null,
            deterioratedWithoutReturn: false,
            triggered: false,
            triggerReason: null
        };
    }

    function advancePostDischargeMonitor(monitor, deltaMinutes, options = {}) {
        if (!monitor || !monitor.active || monitor.triggered) {
            return { triggered: false, expired: false };
        }
        const delta = Math.max(0, Number(deltaMinutes || 0));
        if (delta <= 0) return { triggered: false, expired: false };

        const remaining = Math.max(0, (monitor.windowMinutes || 5) - (monitor.elapsedMinutes || 0));
        const step = Math.min(delta, remaining);
        monitor.elapsedMinutes = Number(((monitor.elapsedMinutes || 0) + step).toFixed(2));

        if (monitor.shouldDeteriorate && step > 0) {
            const drop = monitor.deteriorationRatePerMin * step;
            monitor.accumulatedDrop = Number(((monitor.accumulatedDrop || 0) + drop).toFixed(2));
            monitor.currentComplexity = Math.max(-100, Math.round(monitor.currentComplexity - drop));
            monitor.currentSeverityTier = Math.max(
                monitor.currentSeverityTier,
                getSeverityTierFromComplexity(monitor.currentComplexity)
            );
            if (monitor.canBecomeCritical && monitor.currentComplexity <= -85) {
                monitor.currentCritical = true;
                monitor.currentSeverityTier = 5;
            }

            const totalDrop = Math.max(
                monitor.baselineComplexity - monitor.currentComplexity,
                Math.round(monitor.accumulatedDrop)
            );
            const tierIncreased = monitor.currentSeverityTier > monitor.baselineSeverityTier;
            const criticalEscalated =
                (monitor.baselineCritical && !monitor.stabilizedAtDischarge && totalDrop >= 5) ||
                (!monitor.baselineCritical && monitor.currentCritical);
            const crossedSevereRedline =
                monitor.currentComplexity <= SEVERE_RETURN_COMPLEXITY_REDLINE && totalDrop >= 4;

            let deteriorationReason = null;
            if (criticalEscalated) {
                deteriorationReason = "危重病情迅速恶化";
            } else if (totalDrop >= 10) {
                deteriorationReason = "离院后短时间内病情急剧下滑";
            } else if (tierIncreased && totalDrop >= 6) {
                deteriorationReason = "离院后病情分级加重";
            } else if (crossedSevereRedline) {
                deteriorationReason = "离院后病情跌破警戒线";
            }

            if (deteriorationReason) {
                const rawProb = monitor.returnProbability === undefined || monitor.returnProbability === null
                    ? MAX_DETERIORATION_RETURN_PROBABILITY
                    : Number(monitor.returnProbability);
                const effectiveProbability = Math.min(
                    MAX_DETERIORATION_RETURN_PROBABILITY,
                    Math.max(0, Number.isFinite(rawProb) ? rawProb : 0)
                );
                const randomFn = typeof options.randomFn === "function" ? options.randomFn : Math.random;
                const roll = monitor.returnRoll !== undefined && monitor.returnRoll !== null
                    ? Number(monitor.returnRoll)
                    : Number(randomFn());
                monitor.returnRolled = true;
                monitor.returnRoll = roll;
                monitor.active = false;

                if (roll < effectiveProbability) {
                    monitor.triggered = true;
                    monitor.triggerReason = deteriorationReason;
                    return {
                        triggered: true,
                        expired: false,
                        deteriorated: true,
                        reason: deteriorationReason,
                        returnProbability: effectiveProbability,
                        roll
                    };
                }

                monitor.triggered = false;
                monitor.deterioratedWithoutReturn = true;
                monitor.triggerReason = null;
                return {
                    triggered: false,
                    expired: true,
                    deteriorated: true,
                    skippedByProbability: true,
                    reason: deteriorationReason,
                    returnProbability: effectiveProbability,
                    roll
                };
            }
        }

        if (monitor.elapsedMinutes >= (monitor.windowMinutes || 5)) {
            monitor.active = false;
            return { triggered: false, expired: true };
        }
        return { triggered: false, expired: false };
    }

    return {
        SEVERE_RETURN_COMPLEXITY_REDLINE,
        MAX_DETERIORATION_RETURN_PROBABILITY,
        applyDiagnosisResult,
        isTreatmentResolved,
        recordTreatmentSuccess,
        getCompletenessGrade,
        getReturnHospitalPenalty,
        getSurgeryScoreDelta,
        applySurgeryOutcome,
        evaluateDiagnosisCompleteness,
        applyCompletenessScore,
        createPostDischargeMonitor,
        advancePostDischargeMonitor
    };
});
