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
    const untreatedOutcome = GameScoring.advancePostDischargeMonitor(untreatedMonitor, 15);
    assert.equal(untreatedOutcome.triggered, true);
    assert.equal(untreatedMonitor.elapsedMinutes, 5);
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
