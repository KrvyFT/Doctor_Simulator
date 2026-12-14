const test = require("node:test");
const assert = require("node:assert/strict");
const GameScoring = require("../js/scoring.js");
const { createGame, resetRun } = require("./helpers/game-sandbox.js");

// ---------------------------------------------------------------------------
// Fixtures
//
// The browser modules are loaded into a vm sandbox by tests/helpers/game-sandbox.js,
// so these tests exercise the real game code instead of a re-implementation.
// Patient generation is random in production; every fixture below picks an
// authored case by id instead of relying on the random draw.
// ---------------------------------------------------------------------------

const UNTREATED_OUTPATIENT = {
    complexity: -32, severityTier: 2, faceId: "F3",
    critical: false, stabilized: false, needsAdmission: false,
    diagnosisId: null, diagnosisCorrect: null, treatmentResolved: false
};

// A patient whose only risk factor is an unfinished treatment (2.2 points per
// minute): it crosses the 10-point return threshold inside the five-minute
// window, but only in the final minute of it.
const SLOW_DETERIORATION = {
    complexity: -20, severityTier: 1, faceId: "F2",
    critical: false, stabilized: false, needsAdmission: false,
    diagnosisId: "dx1", diagnosisCorrect: true, treatmentResolved: false
};

function makeMonitor(overrides = {}) {
    return GameScoring.createPostDischargeMonitor(
        { ...UNTREATED_OUTPATIENT, ...overrides },
        { nowMinutes: 600, deteriorationMultiplier: 1.0, source: "finish_diagnosis", isOutpatientOrER: true }
    );
}

// Spawn the deterministic outpatient fixture and run it through the real
// "finish diagnosis" path, which installs the post-discharge monitor.
function spawnUntreatedOutpatient(game, returnRoll = 0.1) {
    const caseData = game.run("getCaseById('neph_iga_01')");
    const patient = game.run("spawnPatient")(caseData, { allowVariant: true });
    game.run("handleFinishDiagnosis")(patient.uid);
    const live = patientById(game, patient.uid);
    if (live?.postDischargeMonitor && returnRoll !== undefined) {
        live.postDischargeMonitor.returnRoll = returnRoll;
        game.run("saveGame")();
    }
    return patient;
}

function patientById(game, uid) {
    return game.state.patients.find(item => item.uid === uid);
}

function fillEverySlot(game) {
    const state = game.state;
    const caseData = game.run("getCaseById('neph_iga_01')");
    const slots = [
        "op-01", "op-02", "op-03", "op-04", "op-05", "op-06",
        "wd-01", "wd-02", "wd-03", "wd-04", "wd-05", "wd-06"
    ];
    slots.forEach((slot, index) => {
        state.patients.push({
            uid: "occupy_" + index,
            caseId: caseData.id,
            baseCaseId: caseData.id,
            caseData,
            name: "占位" + index,
            age: 40,
            sex: "male",
            slotKey: slot,
            status: "active",
            complexity: -10,
            severityTier: 0,
            faceId: "F0",
            critical: false,
            stabilized: true,
            needsAdmission: false,
            examsDone: [],
            diagnosisId: null,
            drugsUsed: [],
            devicesUsed: [],
            waitTimer: 0
        });
    });
}

// ---------------------------------------------------------------------------
// A. Monitoring time boundaries
// ---------------------------------------------------------------------------

test("monitoring accumulates in multiple increments and trips exactly at the five-minute boundary", () => {
    const monitor = makeMonitor();
    assert.equal(monitor.windowMinutes, 5);

    const afterTwo = GameScoring.advancePostDischargeMonitor(monitor, 2, { randomFn: () => 0.1 });
    assert.equal(afterTwo.triggered, false, "two minutes alone must not trigger the return");
    assert.equal(monitor.elapsedMinutes, 2);

    const afterThree = GameScoring.advancePostDischargeMonitor(monitor, 3, { randomFn: () => 0.1 });
    assert.equal(monitor.elapsedMinutes, 5);
    assert.equal(afterThree.triggered, true, "the third minute of the pair crosses the threshold");
    assert.equal(afterThree.expired, false);
    assert.equal(monitor.triggerReason, "离院后短时间内病情急剧下滑");
});

test("a monitored patient is not recalled before the deterioration threshold is crossed", () => {
    const monitor = makeMonitor(SLOW_DETERIORATION);
    assert.equal(monitor.deteriorationRatePerMin, 2.2);

    const outcome = GameScoring.advancePostDischargeMonitor(monitor, 4, { randomFn: () => 0.1 });
    assert.equal(outcome.triggered, false, "four minutes of slow deterioration stays below the threshold");
    assert.equal(outcome.expired, false);
    assert.equal(monitor.elapsedMinutes, 4);
    assert.equal(monitor.triggered, false);
    assert.ok(Math.round(monitor.accumulatedDrop) < 10);

    const boundary = GameScoring.advancePostDischargeMonitor(monitor, 1, { randomFn: () => 0.1 });
    assert.equal(boundary.triggered, true, "the fifth minute crosses the threshold");
});

test("monitoring beyond five minutes closes the window without overshooting it", () => {
    const resolvedMonitor = GameScoring.createPostDischargeMonitor(
        {
            complexity: -10, severityTier: 0, faceId: "F0", critical: false, stabilized: true,
            needsAdmission: false, diagnosisId: "dx1", diagnosisCorrect: true,
            treatmentResolved: true, treatOutcome: "improved"
        },
        { nowMinutes: 600, deteriorationMultiplier: 1.0, source: "discharge", isOutpatientOrER: false }
    );
    const outcome = GameScoring.advancePostDischargeMonitor(resolvedMonitor, 45);
    assert.equal(outcome.triggered, false);
    assert.equal(outcome.expired, true);
    assert.equal(resolvedMonitor.elapsedMinutes, 5, "elapsed time is clamped to the five-minute window");
    assert.equal(resolvedMonitor.active, false);
});

test("repeated time advancement after a return event cannot trigger the same monitor twice", () => {
    const monitor = makeMonitor();
    assert.equal(GameScoring.advancePostDischargeMonitor(monitor, 5, { randomFn: () => 0.1 }).triggered, true);

    const firstReason = monitor.triggerReason;
    const replay = GameScoring.advancePostDischargeMonitor(monitor, 5, { randomFn: () => 0.1 });
    assert.equal(replay.triggered, false);
    assert.equal(replay.expired, false);
    assert.equal(monitor.triggerReason, firstReason, "the reason of the original event is preserved");
    assert.equal(monitor.elapsedMinutes, 5, "elapsed time stops at the trigger point");
});

// ---------------------------------------------------------------------------
// B. Return-hospital lifecycle
// ---------------------------------------------------------------------------

test("a discharged outpatient that deteriorates returns exactly once with a severity adjustment", () => {
    const game = createGame();
    resetRun(game);
    const state = game.state;

    const patient = spawnUntreatedOutpatient(game);
    const monitor = patientById(game, patient.uid).postDischargeMonitor;
    const baselineComplexity = monitor.baselineComplexity;
    const baselineTier = monitor.baselineSeverityTier;
    assert.equal(patientById(game, patient.uid).status, "discharged");
    assert.equal(state.returnHospitalCount, 0);

    game.run("advanceTime")(5, "standby");

    const returned = patientById(game, patient.uid);
    assert.equal(returned.status, "active");
    assert.equal(returned.isReturned, true);
    assert.equal(returned.returnCount, 1);
    assert.equal(state.returnHospitalCount, 1);
    assert.ok(returned.complexity <= baselineComplexity - 4, "the returned patient is worse than at discharge");
    assert.ok(returned.severityTier >= baselineTier, "the returned patient is never upgraded to a lower tier");
    assert.equal(returned.slotKey?.startsWith("op-"), true);
    assert.ok(!state.waitingQueue.includes(patient.uid));

    // Same discharge event, more time: still one return.
    game.run("advanceTime")(30, "standby");
    assert.equal(state.returnHospitalCount, 1);
    assert.equal(patientById(game, patient.uid).returnCount, 1);
});

test("a returned patient keeps the diagnosis and examination history recorded before discharge", () => {
    const game = createGame();
    resetRun(game);

    const patient = spawnUntreatedOutpatient(game);
    const live = patientById(game, patient.uid);
    live.diagnosisId = "iga";
    live.diagnosisCorrect = true;
    live.diagnosisScored = true;
    live.examsDone = [{ id: "ua", displayName: "尿常规", result: "镜下血尿" }];
    live.hasSeenPhysicalExam = true;

    game.run("advanceTime")(5, "standby");

    const returned = patientById(game, patient.uid);
    assert.equal(returned.isReturned, true);
    assert.equal(returned.diagnosisId, "iga");
    assert.equal(returned.diagnosisCorrect, true);
    assert.deepEqual(returned.examsDone.map(exam => exam.id), ["ua"]);
    assert.equal(returned.hasSeenPhysicalExam, true, "examination history is retained across the return");
});

test("rendering the urgent notification repeatedly does not increment the return count", () => {
    const game = createGame();
    resetRun(game);

    const patient = spawnUntreatedOutpatient(game);
    game.run("advanceTime")(5, "standby");
    assert.equal(game.state.returnHospitalCount, 1);

    game.run("renderNotifications")();
    game.run("renderNotifications")();
    game.run("renderScreen")();

    assert.equal(game.state.returnHospitalCount, 1);
    assert.equal(patientById(game, patient.uid).returnCount, 1);
});

test("each new discharge event can produce at most one further return and penalties stack linearly", () => {
    const game = createGame();
    resetRun(game);

    const patient = spawnUntreatedOutpatient(game);
    game.run("advanceTime")(5, "standby");
    assert.equal(game.state.returnHospitalCount, 1);

    // The returned patient is active again; finish the diagnosis without treatment.
    game.run("handleFinishDiagnosis")(patient.uid);
    const secondDischarge = patientById(game, patient.uid);
    assert.equal(secondDischarge.status, "discharged");
    secondDischarge.postDischargeMonitor.returnRoll = 0.1;

    game.run("advanceTime")(5, "standby");
    assert.equal(game.state.returnHospitalCount, 2, "a genuinely new discharge event produces a second return");
    assert.equal(patientById(game, patient.uid).returnCount, 2);
    assert.equal(GameScoring.getReturnHospitalPenalty(game.state.returnHospitalCount), -100);
});

test("a deteriorating outpatient that misses the return probability stays discharged without penalty", () => {
    const game = createGame();
    resetRun(game);

    const patient = spawnUntreatedOutpatient(game, 0.95);
    game.run("advanceTime")(5, "standby");

    const afterMiss = patientById(game, patient.uid);
    assert.equal(afterMiss.status, "discharged");
    assert.equal(afterMiss.returnCount, 0);
    assert.equal(afterMiss.postDischargeMonitor.active, false);
    assert.equal(afterMiss.postDischargeMonitor.triggered, false);
    assert.equal(afterMiss.postDischargeMonitor.deterioratedWithoutReturn, true);
    assert.equal(game.state.returnHospitalCount, 0);

    // Further time advancement must not trigger a delayed return.
    game.run("advanceTime")(20, "standby");
    assert.equal(game.state.returnHospitalCount, 0);
    assert.equal(patientById(game, patient.uid).status, "discharged");
});

// ---------------------------------------------------------------------------
// C. Save / load behaviour
// ---------------------------------------------------------------------------

test("a save taken during monitoring restores the window and processes the return once", () => {
    const game = createGame();
    resetRun(game);
    const patient = spawnUntreatedOutpatient(game);

    const raw = game.sandbox.localStorage.getItem("dutyDoctorSim.save.v1");
    assert.ok(raw, "finishing the diagnosis persists the run");
    const saved = JSON.parse(raw);
    const savedPatient = saved.activeRun.patients.find(item => item.uid === patient.uid);
    assert.equal(savedPatient.postDischargeMonitor.active, true);
    assert.equal(savedPatient.postDischargeMonitor.elapsedMinutes, 0);

    // Restore into a clean sandbox that only has the save.
    const restored = createGame({ storage: [["dutyDoctorSim.save.v1", raw]] });
    restored.run("loadGame")();
    restored.run("resumeActiveRun")();

    const resumed = patientById(restored, patient.uid);
    assert.equal(restored.state.screen, "game");
    assert.equal(resumed.status, "discharged");
    assert.equal(resumed.postDischargeMonitor.active, true);
    assert.equal(restored.state.returnHospitalCount, 0);

    restored.run("advanceTime")(5, "standby");
    assert.equal(restored.state.returnHospitalCount, 1);
    assert.equal(patientById(restored, patient.uid).status, "active");

    // Continuing after the restored return must not replay the event.
    restored.run("advanceTime")(10, "standby");
    assert.equal(restored.state.returnHospitalCount, 1);
    assert.equal(patientById(restored, patient.uid).returnCount, 1);
});

test("restoring a save whose monitoring window already expired does not fabricate a return", () => {
    const game = createGame();
    resetRun(game);

    // A fully treated outpatient: the monitor never deteriorates, so the
    // window simply expires after five minutes.
    const caseData = game.run("getCaseById('neuro_migraine_01')");
    const patient = game.run("spawnPatient")(caseData, { allowVariant: true });
    const live = patientById(game, patient.uid);
    live.treatmentResolved = true;
    live.treatOutcome = "improved";
    live.diagnosisId = "migraine";
    live.diagnosisCorrect = true;
    live.stabilized = true;
    game.run("handleFinishDiagnosis")(patient.uid);

    game.run("advanceTime")(5, "standby");
    const afterWindow = patientById(game, patient.uid);
    assert.equal(afterWindow.status, "discharged");
    assert.equal(afterWindow.postDischargeMonitor.active, false);
    assert.equal(afterWindow.postDischargeMonitor.triggered, false);
    assert.equal(game.state.returnHospitalCount, 0);

    const raw = game.sandbox.localStorage.getItem("dutyDoctorSim.save.v1");
    const restored = createGame({ storage: [["dutyDoctorSim.save.v1", raw]] });
    restored.run("loadGame")();
    restored.run("resumeActiveRun")();

    restored.run("advanceTime")(20, "standby");
    const restoredPatient = patientById(restored, patient.uid);
    assert.equal(restoredPatient.status, "discharged");
    assert.equal(restoredPatient.returnCount, 0);
    assert.equal(restored.state.returnHospitalCount, 0, "an expired monitor stays expired across restore");
});

// ---------------------------------------------------------------------------
// D. Bed and queue behaviour
// ---------------------------------------------------------------------------

test("a return with no free bed waits in the queue and is counted once when a bed appears", () => {
    const game = createGame();
    resetRun(game);
    const state = game.state;

    const patient = spawnUntreatedOutpatient(game);
    fillEverySlot(game);
    assert.equal(game.run("findReturnSlot")(), null, "fixture must occupy every slot");

    game.run("advanceTime")(5, "standby");

    const waiting = patientById(game, patient.uid);
    assert.equal(waiting.status, "waiting");
    assert.equal(waiting.slotKey, null);
    assert.equal(state.returnHospitalCount, 1);
    assert.equal(waiting.returnCount, 1);
    assert.ok(state.waitingQueue.includes(patient.uid), "the returned patient joins the waiting queue");

    const occupant = state.patients.find(item => item.uid === "occupy_0");
    occupant.status = "discharged";
    occupant.slotKey = null;

    game.run("advanceTime")(5, "standby");

    const admitted = patientById(game, patient.uid);
    assert.equal(admitted.status, "active");
    assert.equal(admitted.slotKey, "op-01");
    assert.equal(state.returnHospitalCount, 1, "bed assignment must not count as another return");
    assert.equal(admitted.returnCount, 1);
    assert.ok(!state.waitingQueue.includes(patient.uid));
});

// ---------------------------------------------------------------------------
// E. Legacy follow-up compatibility
// ---------------------------------------------------------------------------

test("a legacy follow-up due inside the monitoring window defers and never duplicates the returned patient", () => {
    const game = createGame();
    resetRun(game);
    const state = game.state;
    state.gameMinutes = 740;

    const patient = spawnUntreatedOutpatient(game);
    const live = patientById(game, patient.uid);

    // Deterministic legacy follow-up fired at the exact monitor deadline.
    game.run("addScheduledEvent")("followup", 745, {
        cycleId: live.dischargeCycleId,
        snapshot: {
            sourceUid: patient.uid,
            cycleId: live.dischargeCycleId,
            name: live.name,
            age: live.age,
            sex: live.sex,
            caseId: live.caseId,
            baseCaseId: live.baseCaseId,
            label: live.label,
            complexity: live.complexity,
            faceId: live.faceId,
            severityTier: live.severityTier,
            critical: live.critical
        }
    });

    game.run("advanceTime")(5, "standby");

    const liveForCase = state.patients.filter(item =>
        item.caseId === patient.caseId && (item.status === "active" || item.status === "waiting")
    );
    // The monitor triggered, so the original patient is back; the legacy
    // follow-up of that same discharge cycle must not add a second record.
    assert.equal(state.returnHospitalCount, 1);
    assert.equal(liveForCase.length, 1, "one live record for one discharge cycle");
    assert.equal(liveForCase[0].uid, patient.uid);
    assert.equal(liveForCase[0].isReturned, true);
    assert.equal(liveForCase.filter(item => item.isFollowup).length, 0);
    assert.equal(
        state.scheduledEvents.filter(event => event.type === "followup").length,
        0,
        "the superseded follow-up must not stay pending"
    );
});

// ---------------------------------------------------------------------------
// Penalty application, settlement text, and difficulty scaling
// ---------------------------------------------------------------------------

test("difficulty multiplier is applied once to a base score that already contains the penalty", () => {
    const game = createGame();
    resetRun(game);
    const state = game.state;

    for (const [difficulty, multiplier] of [["easy", 0.8], ["normal", 1], ["hard", 1.1], ["hell", 1.25]]) {
        state.difficulty = difficulty;
        state.returnHospitalCount = 0;
        state.usedHintsThisShift = false;
        state.runFlags = { usedHints: false };
        // A return recomputes the shift rating before the final score, so the
        // rating must be refreshed here too or the penalty would look smaller.
        game.run("calculateShiftRating")();
        const withoutReturns = game.run("calculateScore")();
        state.returnHospitalCount = 2;
        game.run("calculateShiftRating")();
        const withReturns = game.run("calculateScore")();
        // The whole raw score is floored after multiplying, so the observed
        // delta can differ from 100 * multiplier by less than one point.
        const observed = withoutReturns - withReturns;
        assert.ok(
            Math.abs(observed - 100 * multiplier) < 1,
            difficulty + ": expected about " + 100 * multiplier + ", observed " + observed
        );
    }
});

test("shift rating ignores the return count, so the deduction is not applied twice", () => {
    const game = createGame();
    resetRun(game);
    const state = game.state;

    state.returnHospitalCount = 0;
    const withoutReturns = game.run("calculateShiftRating")();
    state.returnHospitalCount = 4;
    const withReturns = game.run("calculateShiftRating")();
    assert.equal(withReturns, withoutReturns);
});

test("settlement screen describes the deduction as a base-score penalty affected by the multiplier", () => {
    const game = createGame();
    resetRun(game);
    const state = game.state;
    state.screen = "handoff";
    state.score = 800;

    game.run("renderScreen")();
    let html = game.sandbox.document.getElementById("screenContainer").innerHTML;
    assert.ok(!html.includes("返院："), "no penalty line without returns");

    state.returnHospitalCount = 3;
    game.run("renderScreen")();
    html = game.sandbox.document.getElementById("screenContainer").innerHTML;
    assert.match(html, /离院后病情恶化返院：3 人次/);
    assert.match(html, /基础分 -150/);
    assert.match(html, /受难度倍率影响/);
    assert.doesNotMatch(html, /总分 -150/, "the panel must not promise an exact final-score change");
});

test("penalty helper accepts numeric strings and rejects unusable input consistently", () => {
    assert.equal(GameScoring.getReturnHospitalPenalty("2"), -100);
    assert.equal(GameScoring.getReturnHospitalPenalty(NaN), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(null), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(0.9), 0);
    assert.equal(GameScoring.getReturnHospitalPenalty(2.9), -100);
});
