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

    return { applyDiagnosisResult, isTreatmentResolved, recordTreatmentSuccess };
});
