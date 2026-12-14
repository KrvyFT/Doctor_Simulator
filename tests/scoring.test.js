const test = require("node:test");
const assert = require("node:assert/strict");
const GameScoring = require("../js/scoring.js");

function makeState() {
    return { correctDiagnoses: 0, wrongDiagnoses: 0, correctTreatments: 0 };
}

test("re-submitting the same correct diagnosis does not accumulate score", () => {
    const state = makeState();
    const patient = { diagnosisId: null, diagnosisCorrect: null, diagnosisScored: false };

    GameScoring.applyDiagnosisResult(patient, state, "dx-a", true);
    GameScoring.applyDiagnosisResult(patient, state, "dx-a", true);

    assert.equal(state.correctDiagnoses, 1);
    assert.equal(state.wrongDiagnoses, 0);
});

test("changing a wrong diagnosis to a correct one replaces the scored result", () => {
    const state = makeState();
    const patient = { diagnosisId: null, diagnosisCorrect: null, diagnosisScored: false };

    GameScoring.applyDiagnosisResult(patient, state, "dx-wrong", false);
    GameScoring.applyDiagnosisResult(patient, state, "dx-correct", true);

    assert.equal(state.correctDiagnoses, 1);
    assert.equal(state.wrongDiagnoses, 0);
});

test("changing a correct diagnosis to a wrong one replaces the scored result", () => {
    const state = makeState();
    const patient = { diagnosisId: null, diagnosisCorrect: null, diagnosisScored: false };

    GameScoring.applyDiagnosisResult(patient, state, "dx-correct", true);
    GameScoring.applyDiagnosisResult(patient, state, "dx-wrong", false);

    assert.equal(state.correctDiagnoses, 0);
    assert.equal(state.wrongDiagnoses, 1);
});

test("legacy saved diagnosis results are treated as already scored", () => {
    const state = { correctDiagnoses: 1, wrongDiagnoses: 0, correctTreatments: 0 };
    const patient = { diagnosisId: "dx-old", diagnosisCorrect: true };

    GameScoring.applyDiagnosisResult(patient, state, "dx-old", true);

    assert.equal(state.correctDiagnoses, 1);
    assert.equal(state.wrongDiagnoses, 0);
    assert.equal(patient.diagnosisScored, true);
});

test("successful treatment is scored exactly once", () => {
    const state = makeState();
    const patient = { treatOutcome: null, treatmentResolved: false };

    assert.equal(GameScoring.recordTreatmentSuccess(patient, state), true);
    assert.equal(GameScoring.recordTreatmentSuccess(patient, state), false);
    assert.equal(state.correctTreatments, 1);
    assert.equal(patient.treatmentResolved, true);
});

test("failed treatment remains retryable until a successful result", () => {
    const state = makeState();
    const patient = { treatOutcome: "worsened", treatmentResolved: false };

    assert.equal(GameScoring.isTreatmentResolved(patient), false);
    assert.equal(GameScoring.recordTreatmentSuccess(patient, state), true);
    assert.equal(state.correctTreatments, 1);
});

test("legacy successful treatment saves are migrated as resolved", () => {
    const state = makeState();
    const patient = { treatOutcome: "improved" };

    assert.equal(GameScoring.isTreatmentResolved(patient), true);
    assert.equal(GameScoring.recordTreatmentSuccess(patient, state), false);
    assert.equal(state.correctTreatments, 0);
});

test("completeness evaluation weights physical < exams < diagnosis < treatment", () => {
    const caseData = {
        department: "cardiology",
        exams: [
            { id: "ecg", displayName: "心电图" },
            { id: "trop", displayName: "肌钙蛋白" }
        ],
        diagnosisOptions: [
            { id: "dx1", label: "冠心病", correct: true, primaryDept: "cardiology" }
        ],
        correctDrugIds: ["aspirin"],
        correctDeviceIds: []
    };

    const onlyPhysical = GameScoring.evaluateDiagnosisCompleteness({
        uid: "p1", name: "测试甲", slotKey: "op-01", caseData,
        hasSeenPhysicalExam: true, examsDone: [], diagnosisId: null, treatmentResolved: false
    }, { department: "cardiology", isOutpatientOrER: true });

    const onlyExams = GameScoring.evaluateDiagnosisCompleteness({
        uid: "p2", name: "测试乙", slotKey: "op-01", caseData,
        hasSeenPhysicalExam: false, examsDone: [{ id: "ecg" }, { id: "trop" }], diagnosisId: null, treatmentResolved: false
    }, { department: "cardiology", isOutpatientOrER: true });

    const onlyTreatment = GameScoring.evaluateDiagnosisCompleteness({
        uid: "p3", name: "测试丙", slotKey: "op-01", caseData,
        hasSeenPhysicalExam: false, examsDone: [], diagnosisId: null, treatmentResolved: true, treatOutcome: "improved"
    }, { department: "cardiology", isOutpatientOrER: true });

    const fullCare = GameScoring.evaluateDiagnosisCompleteness({
        uid: "p4", name: "测试丁", slotKey: "op-01", caseData,
        hasSeenPhysicalExam: true, examsDone: [{ id: "ecg" }, { id: "trop" }],
        diagnosisId: "dx1", diagnosisCorrect: true, treatmentResolved: true, treatOutcome: "improved"
    }, { department: "cardiology", isOutpatientOrER: true });

    assert.equal(onlyPhysical.totalScore, 10);
    assert.equal(onlyExams.totalScore, 20);
    assert.equal(onlyTreatment.totalScore, 45);
    assert.ok(onlyPhysical.totalScore < onlyExams.totalScore);
    assert.ok(onlyExams.totalScore < onlyTreatment.totalScore);
    assert.equal(fullCare.totalScore, 100);
    assert.equal(fullCare.grade, "优秀");
    assert.equal(fullCare.ratingDelta, 8);
    assert.equal(fullCare.scoreDelta, 40);
});

test("critical or admission-required outpatient finish applies extra penalty and avoids duplicate scoring", () => {
    const state = { completenessScoreDelta: 0, completenessRatingDelta: 0 };
    const caseData = {
        department: "nephrology",
        exams: [{ id: "cmp", displayName: "电解质" }],
        diagnosisOptions: [{ id: "hk", label: "高钾血症", correct: true, primaryDept: "nephrology" }],
        correctDrugIds: ["caglu"],
        correctDeviceIds: []
    };
    const patient = {
        uid: "p_crit", name: "危重甲", slotKey: "op-01", caseData,
        critical: true, stabilized: false, needsAdmission: true,
        hasSeenPhysicalExam: true, examsDone: [{ id: "cmp" }],
        diagnosisId: "hk", diagnosisCorrect: true, treatmentResolved: false
    };

    const firstReport = GameScoring.evaluateDiagnosisCompleteness(patient, {
        department: "nephrology", isOutpatientOrER: true
    });
    assert.ok(firstReport.penalties.some(p => p.points === 30));
    GameScoring.applyCompletenessScore(patient, state, firstReport);
    assert.equal(state.completenessScoreDelta, firstReport.scoreDelta);

    // 返院后补齐治疗并再次结束诊断，应替换而非累加
    patient.critical = false;
    patient.needsAdmission = false;
    patient.stabilized = true;
    patient.treatmentResolved = true;
    patient.treatOutcome = "improved";
    const secondReport = GameScoring.evaluateDiagnosisCompleteness(patient, {
        department: "nephrology", isOutpatientOrER: true
    });
    GameScoring.applyCompletenessScore(patient, state, secondReport);
    assert.equal(state.completenessScoreDelta, secondReport.scoreDelta);
    assert.equal(state.completenessRatingDelta, secondReport.ratingDelta);
});

test("post-discharge 5-minute monitor triggers return on severe deterioration and stays calm when resolved", () => {
    const curedPatient = {
        complexity: -10, severityTier: 0, faceId: "F0",
        critical: false, stabilized: true, needsAdmission: false,
        diagnosisId: "dx1", diagnosisCorrect: true, treatmentResolved: true, treatOutcome: "improved"
    };
    const curedMonitor = GameScoring.createPostDischargeMonitor(curedPatient, {
        nowMinutes: 500, deteriorationMultiplier: 1.0, source: "finish_diagnosis", isOutpatientOrER: true
    });
    const curedOutcome = GameScoring.advancePostDischargeMonitor(curedMonitor, 15);
    assert.equal(curedOutcome.triggered, false);
    assert.equal(curedOutcome.expired, true);

    const untreatedPatient = {
        complexity: -28, severityTier: 1, faceId: "F2",
        critical: false, stabilized: false, needsAdmission: false,
        diagnosisId: null, diagnosisCorrect: null, treatmentResolved: false
    };
    const untreatedMonitor = GameScoring.createPostDischargeMonitor(untreatedPatient, {
        nowMinutes: 500, deteriorationMultiplier: 1.0, source: "finish_diagnosis", isOutpatientOrER: true
    });
    assert.ok(untreatedMonitor.returnProbability > 0);
    assert.ok(untreatedMonitor.returnProbability <= GameScoring.MAX_DETERIORATION_RETURN_PROBABILITY);
    const untreatedOutcome = GameScoring.advancePostDischargeMonitor(untreatedMonitor, 15, {
        randomFn: () => 0.1
    });
    assert.equal(untreatedOutcome.triggered, true);
    assert.equal(untreatedMonitor.elapsedMinutes, 5);
});

test("post-discharge absolute redline is lowered to -70", () => {
    assert.equal(GameScoring.SEVERE_RETURN_COMPLEXITY_REDLINE, -70);

    // Previously <= -50 would trigger the absolute redline even on mild drop;
    // at -52 dropping by 4 to -56 (same tier 3, totalDrop < 10) it must NOT trigger.
    const midSeverityMonitor = {
        active: true,
        windowMinutes: 5,
        elapsedMinutes: 0,
        baselineComplexity: -52,
        baselineSeverityTier: 3,
        baselineCritical: false,
        currentComplexity: -52,
        currentSeverityTier: 3,
        currentCritical: false,
        canBecomeCritical: false,
        stabilizedAtDischarge: false,
        shouldDeteriorate: true,
        deteriorationRatePerMin: 0.8,
        returnProbability: 0.6,
        triggered: false,
        triggerReason: null
    };
    const midOutcome = GameScoring.advancePostDischargeMonitor(midSeverityMonitor, 5, {
        randomFn: () => 0.0
    });
    assert.equal(midOutcome.triggered, false);
    assert.equal(midOutcome.expired, true);
    assert.equal(midSeverityMonitor.currentComplexity, -56);

    // Dropping below the lowered -70 redline (-67 -> -71, drop = 4) triggers the redline.
    const severeRedlineMonitor = {
        ...midSeverityMonitor,
        active: true,
        elapsedMinutes: 0,
        baselineComplexity: -67,
        baselineSeverityTier: 4,
        currentComplexity: -67,
        currentSeverityTier: 4,
        accumulatedDrop: 0,
        returnRolled: false,
        returnRoll: null,
        deterioratedWithoutReturn: false
    };
    const redlineOutcome = GameScoring.advancePostDischargeMonitor(severeRedlineMonitor, 5, {
        randomFn: () => 0.0
    });
    assert.equal(redlineOutcome.triggered, true);
    assert.equal(severeRedlineMonitor.triggerReason, "离院后病情跌破警戒线");
    assert.ok(severeRedlineMonitor.currentComplexity <= -70);
});

test("post-discharge deterioration return is probabilistic and overall return ratio never exceeds 60%", () => {
    assert.equal(GameScoring.MAX_DETERIORATION_RETURN_PROBABILITY, 0.6);

    const profiles = [
        // Critical unstable (highest risk)
        {
            complexity: -88, severityTier: 4, faceId: "F6",
            critical: true, stabilized: false, needsAdmission: true,
            diagnosisId: null, diagnosisCorrect: null, treatmentResolved: false
        },
        // Untreated + undiagnosed outpatient
        {
            complexity: -32, severityTier: 2, faceId: "F3",
            critical: false, stabilized: false, needsAdmission: false,
            diagnosisId: null, diagnosisCorrect: null, treatmentResolved: false
        },
        // Diagnosed correctly but untreated
        {
            complexity: -28, severityTier: 1, faceId: "F2",
            critical: false, stabilized: false, needsAdmission: false,
            diagnosisId: "dx1", diagnosisCorrect: true, treatmentResolved: false
        },
        // Misdiagnosed with worsening
        {
            complexity: -40, severityTier: 2, faceId: "F3",
            critical: false, stabilized: false, needsAdmission: false,
            diagnosisId: "wrong", diagnosisCorrect: false, treatmentResolved: false,
            treatOutcome: "worsened"
        }
    ];

    let totalTriggered = 0;
    const samplesPerProfile = 250;
    profiles.forEach(profile => {
        let profileTriggered = 0;
        for (let i = 0; i < samplesPerProfile; i++) {
            const monitor = GameScoring.createPostDischargeMonitor(profile, {
                nowMinutes: 600,
                deteriorationMultiplier: 1.0,
                source: "finish_diagnosis",
                isOutpatientOrER: true
            });
            assert.ok(monitor.returnProbability <= 0.6, "individual probability must never exceed 60%");
            const outcome = GameScoring.advancePostDischargeMonitor(monitor, 5, {
                randomFn: () => (i + 0.5) / samplesPerProfile
            });
            if (outcome.triggered) {
                profileTriggered++;
                totalTriggered++;
            } else {
                assert.equal(outcome.expired, true);
                assert.equal(monitor.active, false);
                assert.equal(monitor.deterioratedWithoutReturn, true);
                // Advancing further after probability miss must not re-roll or trigger.
                const replay = GameScoring.advancePostDischargeMonitor(monitor, 10, {
                    randomFn: () => 0.0
                });
                assert.equal(replay.triggered, false);
            }
        }
        assert.ok(
            profileTriggered / samplesPerProfile <= 0.6,
            "per-profile return ratio must be <= 60%"
        );
    });

    const overallRatio = totalTriggered / (profiles.length * samplesPerProfile);
    assert.ok(overallRatio > 0.3, "deteriorating patients should still return meaningfully");
    assert.ok(overallRatio <= 0.6, "overall deterioration return ratio must never exceed 60%");
});

test("return-hospital penalty is applied once with a single authoritative amount", () => {
    assert.equal(GameScoring.getReturnHospitalPenalty(0), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(1), -50);
    assert.equal(GameScoring.getReturnHospitalPenalty(3), -150);
    assert.equal(GameScoring.getReturnHospitalPenalty(-2), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(undefined), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(Infinity), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(1.5), -50);
});

test("surgery scoring handles correct (+50), wrong (-60), retry offset, and redundant (-30)", () => {
    const state = {
        successfulSurgeries: 0,
        wrongSurgeries: 0,
        redundantSurgeries: 0
    };
    const patient = {
        surgeryResolved: false,
        unoffsetWrongSurgeries: 0,
        lastSurgeryOutcome: null
    };

    // 1. First surgery wrong -> -60
    const wrongRes = GameScoring.applySurgeryOutcome(patient, state, {
        correct: false,
        hasSurgicalIndication: true
    });
    assert.equal(wrongRes.kind, "wrong");
    assert.equal(wrongRes.scoreDelta, -60);
    assert.equal(state.wrongSurgeries, 1);
    assert.equal(patient.unoffsetWrongSurgeries, 1);
    assert.equal(GameScoring.getSurgeryScoreDelta(state), -60);

    // 2. Retry succeeds -> offsets previous wrong surgery penalty and awards +50 (net +50)
    const retryRes = GameScoring.applySurgeryOutcome(patient, state, {
        correct: true,
        hasSurgicalIndication: true
    });
    assert.equal(retryRes.kind, "success");
    assert.equal(retryRes.offsetWrongCount, 1);
    assert.equal(retryRes.scoreDelta, 110);
    assert.equal(state.wrongSurgeries, 0);
    assert.equal(state.successfulSurgeries, 1);
    assert.equal(patient.surgeryResolved, true);
    assert.equal(patient.unoffsetWrongSurgeries, 0);
    assert.equal(GameScoring.getSurgeryScoreDelta(state), 50);

    // 3. Redundant surgery after success -> -30 without extra +50
    const redundantRes = GameScoring.applySurgeryOutcome(patient, state, {
        correct: true,
        hasSurgicalIndication: true,
        wasAlreadyResolved: true
    });
    assert.equal(redundantRes.kind, "redundant");
    assert.equal(redundantRes.scoreDelta, -30);
    assert.equal(state.successfulSurgeries, 1);
    assert.equal(state.redundantSurgeries, 1);
    assert.equal(GameScoring.getSurgeryScoreDelta(state), 20);
});

test("post-discharge monitor respects post-surgery stabilization and wrong-surgery worsening", () => {
    const stabilizedPostSurgery = GameScoring.createPostDischargeMonitor({
        complexity: -10,
        severityTier: 0,
        faceId: "F1",
        critical: false,
        stabilized: true,
        needsAdmission: true,
        diagnosisId: "dx1",
        diagnosisCorrect: true,
        treatmentResolved: false,
        surgeryResolved: true,
        lastSurgeryOutcome: "success"
    }, {
        nowMinutes: 600,
        deteriorationMultiplier: 1.0,
        source: "discharge",
        isOutpatientOrER: false
    });
    assert.equal(stabilizedPostSurgery.shouldDeteriorate, false);
    assert.equal(stabilizedPostSurgery.returnProbability, 0);

    const worsenedPostSurgery = GameScoring.createPostDischargeMonitor({
        complexity: -58,
        severityTier: 3,
        faceId: "F5",
        critical: false,
        stabilized: false,
        needsAdmission: true,
        diagnosisId: "dx1",
        diagnosisCorrect: true,
        treatmentResolved: false,
        surgeryResolved: false,
        lastSurgeryOutcome: "wrong"
    }, {
        nowMinutes: 600,
        deteriorationMultiplier: 1.0,
        source: "discharge",
        isOutpatientOrER: false
    });
    assert.equal(worsenedPostSurgery.shouldDeteriorate, true);
    assert.ok(worsenedPostSurgery.returnProbability > 0);
    assert.ok(worsenedPostSurgery.returnProbability <= 0.6);
});
