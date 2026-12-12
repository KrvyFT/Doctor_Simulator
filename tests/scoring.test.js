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
