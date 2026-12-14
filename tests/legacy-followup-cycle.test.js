const test = require("node:test");
const assert = require("node:assert/strict");
const { createGame, resetRun } = require("./helpers/game-sandbox.js");

// ---------------------------------------------------------------------------
// Legacy follow-up vs post-discharge return: one live record per discharge cycle
//
// The real browser modules run inside the vm sandbox from
// tests/helpers/game-sandbox.js. Every fixture below is authored: the discharge
// path is the real handleFinishDiagnosis(), the follow-up event is inserted with
// the real addScheduledEvent(), and time only moves through advanceTime(). The
// random follow-up probability is bypassed by inserting the event directly,
// because these tests pin lifecycle behaviour rather than scheduling odds.
// ---------------------------------------------------------------------------

// Chronically ill outpatient: five minutes of deterioration cross the return
// threshold, so the monitor recalls the patient inside its window.
const RETURN_WITHIN_WINDOW = {
    caseId: "neph_iga_01",
    tweak: {}
};

// Fully treated outpatient: the monitor never deteriorates and simply expires.
const NO_RETURN = {
    caseId: "neuro_migraine_01",
    tweak: {
        treatmentResolved: true,
        treatOutcome: "improved",
        diagnosisId: "migraine",
        diagnosisCorrect: true,
        stabilized: true
    }
};

function spawnDischarged(game, fixture, returnRoll = 0.1) {
    const caseData = game.run("getCaseById('" + fixture.caseId + "')");
    const patient = game.run("spawnPatient")(caseData, { allowVariant: true });
    const live = patientById(game, patient.uid);
    Object.assign(live, fixture.tweak);
    game.run("handleFinishDiagnosis")(patient.uid);
    if (live.postDischargeMonitor && returnRoll !== undefined) {
        live.postDischargeMonitor.returnRoll = returnRoll;
        game.run("saveGame")();
    }
    // handleFinishDiagnosis() also draws the real 5%/15% follow-up probability.
    // These tests pin lifecycle behaviour, so the random draw is discarded and
    // replaced by the authored event below; the scheduling code itself is not
    // mocked or bypassed anywhere else.
    game.state.scheduledEvents = game.state.scheduledEvents.filter(event => event.type !== "followup");
    return patient.uid;
}

function patientById(game, uid) {
    return game.state.patients.find(item => item.uid === uid);
}

// Insert the legacy follow-up exactly as scheduleLegacyFollowupIfNeeded() does,
// including the discharge-cycle token it shares with the monitor.
function scheduleFollowupAt(game, uid, atMinutes) {
    const live = patientById(game, uid);
    game.run("addScheduledEvent")("followup", atMinutes, {
        cycleId: live.dischargeCycleId,
        snapshot: {
            sourceUid: live.uid,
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
}

function livePatientsFor(game, caseId) {
    return game.state.patients.filter(item =>
        item.caseId === caseId && (item.status === "active" || item.status === "waiting")
    );
}

function followupEvents(game) {
    return game.state.scheduledEvents.filter(event => event.type === "followup");
}

function notificationsOfType(game, type) {
    return game.state.notifications.filter(notification => notification.type === type);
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
            waitTimer: 0,
            spawnMinutes: state.gameMinutes
        });
    });
}

// Deterministic shift clock: the monitoring window of a 740-minute discharge
// ends at 745, so 741/745/750 are before, at, and after the deadline.
// advanceTime() quantises every step to five-minute buckets (unchanged engine
// behaviour), so fixtures use multiples of five for the steps themselves.
function startGame(fixture, options = {}) {
    const game = createGame();
    resetRun(game);
    game.state.gameMinutes = options.nowMinutes ?? 740;
    const uid = spawnDischarged(game, fixture);
    if (options.fillBeds) fillEverySlot(game);
    return { game, uid };
}

function describeLive(game, caseId) {
    return livePatientsFor(game, caseId).map(item => ({
        uid: item.uid,
        status: item.status,
        isReturned: item.isReturned === true,
        isFollowup: item.isFollowup === true,
        returnCount: item.returnCount || 0
    }));
}

// ---------------------------------------------------------------------------
// A. Follow-up due before / exactly at / after the monitoring deadline
// ---------------------------------------------------------------------------

test("a follow-up due inside the window and a return in the same advanceTime leave only the returned patient", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    scheduleFollowupAt(game, uid, 741);

    game.run("advanceTime")(5, "standby");

    assert.equal(game.state.returnHospitalCount, 1);
    const live = describeLive(game, patientById(game, uid).caseId);
    assert.equal(live.length, 1, "one discharge cycle keeps one live record");
    assert.equal(live[0].uid, uid);
    assert.equal(live[0].isReturned, true);
    assert.equal(live[0].isFollowup, false);
    assert.equal(followupEvents(game).length, 0, "the superseded follow-up is dropped, not left pending");
});

test("a follow-up due exactly at the monitoring deadline cannot also spawn a clone", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    const live = patientById(game, uid);
    assert.equal(live.postDischargeMonitor.dischargedAt + live.postDischargeMonitor.windowMinutes, 745);
    scheduleFollowupAt(game, uid, 745);

    game.run("advanceTime")(5, "standby");

    assert.equal(game.state.returnHospitalCount, 1);
    assert.equal(describeLive(game, patientById(game, uid).caseId).length, 1);
    assert.equal(followupEvents(game).length, 0);
});

test("a follow-up due after the monitoring deadline still spawns once when the window expired without a return", () => {
    const { game, uid } = startGame(NO_RETURN);
    scheduleFollowupAt(game, uid, 750);

    game.run("advanceTime")(5, "standby");
    assert.equal(patientById(game, uid).status, "discharged");
    assert.equal(livePatientsFor(game, patientById(game, uid).caseId).length, 0);
    assert.equal(followupEvents(game).length, 1, "the event is still pending before its own time");

    game.run("advanceTime")(5, "standby");

    const live = describeLive(game, patientById(game, uid).caseId);
    assert.equal(live.length, 1, "the legacy follow-up happens exactly once");
    assert.equal(live[0].isFollowup, true);
    assert.equal(game.state.returnHospitalCount, 0);
    assert.equal(followupEvents(game).length, 0);
});

test("a follow-up due inside a window that expires without a return is deferred and then spawns once", () => {
    const { game, uid } = startGame(NO_RETURN);
    scheduleFollowupAt(game, uid, 741);

    game.run("advanceTime")(5, "standby");

    const live = describeLive(game, patientById(game, uid).caseId);
    assert.equal(live.length, 1);
    assert.equal(live[0].isFollowup, true, "the legacy follow-up is preserved, not silently removed");
    assert.equal(patientById(game, uid).status, "discharged");
    assert.equal(game.state.returnHospitalCount, 0);
    assert.equal(followupEvents(game).length, 0);

    // Nothing more happens later: the follow-up is not replayed.
    game.run("advanceTime")(20, "standby");
    assert.equal(livePatientsFor(game, patientById(game, uid).caseId).length, 1);
    assert.equal(
        notificationsOfType(game, "followup").length,
        1,
        "exactly one follow-up notice, not one per time step"
    );
});

// ---------------------------------------------------------------------------
// B. Time-step partitioning
// ---------------------------------------------------------------------------

test("one large time increment and the same time in smaller increments leave the same records", () => {
    const partitions = [[10], [5, 5], [1, 2, 7], [2, 3, 5]];

    for (const fixture of [RETURN_WITHIN_WINDOW, NO_RETURN]) {
        for (const due of [741, 745, 750]) {
            const observed = partitions.map(steps => {
                const { game, uid } = startGame(fixture);
                scheduleFollowupAt(game, uid, due);
                steps.forEach(step => game.run("advanceTime")(step, "standby"));
                const label = patientById(game, uid).caseId;
                return {
                    live: describeLive(game, label).map(item => ({
                        status: item.status,
                        isReturned: item.isReturned,
                        isFollowup: item.isFollowup,
                        returnCount: item.returnCount
                    })),
                    returns: game.state.returnHospitalCount,
                    followupNotices: notificationsOfType(game, "followup").length,
                    returnNotices: notificationsOfType(game, "return_urgent").length,
                    pendingEvents: followupEvents(game).length
                };
            });
            const expected = observed[0];
            observed.forEach((result, index) => {
                assert.deepEqual(
                    result,
                    expected,
                    fixture.caseId + " due=" + due + " partition " + JSON.stringify(partitions[index]) +
                    " must match " + JSON.stringify(partitions[0])
                );
            });
        }
    }
});

// ---------------------------------------------------------------------------
// C. Monitor trigger cancels the outstanding follow-up
// ---------------------------------------------------------------------------

// advanceTime() quantises every step into five-minute buckets, so a single
// advanceTime() call always consumes the whole monitoring window. To observe the
// intermediate "deferred" state (event due, window still open) the clock is moved
// to the event time and the real scheduler is run on its own, which is exactly
// what advanceTime() does before tickPatients(). The monitor has not advanced
// yet at that point, so the window is still open.
function runSchedulerAt(game, atMinutes) {
    game.state.gameMinutes = atMinutes;
    game.run("processScheduledEvents")();
}

test("a monitor-triggered return invalidates the follow-up of that discharge cycle for good", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    scheduleFollowupAt(game, uid, 741);

    runSchedulerAt(game, 741);
    assert.equal(followupEvents(game).length, 1, "the follow-up waits instead of spawning beside a possible return");
    assert.equal(followupEvents(game)[0].deferred, true);

    game.run("advanceTime")(5, "standby");
    assert.equal(game.state.returnHospitalCount, 1);
    assert.equal(followupEvents(game).length, 0, "the return cancels the deferred follow-up");

    game.run("advanceTime")(30, "standby");
    assert.equal(game.state.returnHospitalCount, 1);
    assert.equal(describeLive(game, patientById(game, uid).caseId).length, 1);
    assert.equal(
        notificationsOfType(game, "followup").length,
        0,
        "the cancelled follow-up never produced a clinic notice"
    );
    assert.equal(notificationsOfType(game, "return_urgent").length, 1);
});

// ---------------------------------------------------------------------------
// D. Separate discharge cycles
// ---------------------------------------------------------------------------

test("a later discharge cycle is not blocked or cancelled by a leftover event of the previous cycle", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    game.run("advanceTime")(5, "standby");
    assert.equal(game.state.returnHospitalCount, 1);

    const firstCycle = patientById(game, uid).dischargeCycleId;
    // A stale event from cycle #1, still pending when the patient is discharged
    // again: it must not interfere with cycle #2.
    scheduleFollowupAt(game, uid, 800);
    const staleIds = followupEvents(game).map(event => event.id);
    assert.equal(staleIds.length, 1);

    game.run("handleFinishDiagnosis")(uid);
    const secondPatient = patientById(game, uid);
    secondPatient.postDischargeMonitor.returnRoll = 0.1;
    const secondCycle = secondPatient.dischargeCycleId;
    assert.notEqual(secondCycle, firstCycle, "a new discharge opens a new cycle identity");
    const survivorIds = followupEvents(game).map(event => event.id);
    assert.equal(
        survivorIds.some(id => staleIds.includes(id)),
        false,
        "the previous cycle's event is invalidated by the new discharge"
    );

    // Cycle #2's own follow-up is still schedulable and still behaves.
    const cycleTwoEventIds = followupEvents(game).map(event => event.id);
    scheduleFollowupAt(game, uid, 800);
    assert.ok(followupEvents(game).length >= 1);
    assert.equal(
        followupEvents(game).filter(event => !cycleTwoEventIds.includes(event.id)).length >= 1,
        true,
        "cycle #2 can schedule its own follow-up"
    );
    game.run("advanceTime")(30, "standby");

    const afterSecondWindow = patientById(game, uid);
    assert.equal(afterSecondWindow.isReturned, true, "cycle #2's own monitor recalls the patient");
    assert.equal(game.state.returnHospitalCount, 2, "each encounter produced exactly one return");
    assert.equal(describeLive(game, afterSecondWindow.caseId).length, 1);
    assert.equal(followupEvents(game).length, 0, "every follow-up of cycle #2 is cancelled by its own return");
});

test("a follow-up event left over from an earlier cycle cannot spawn during a later one", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    game.run("advanceTime")(5, "standby");
    game.run("handleFinishDiagnosis")(uid);
    patientById(game, uid).postDischargeMonitor.returnRoll = 0.1;

    // Event of cycle #1 injected after cycle #2 started (a restored or edited save).
    const live = patientById(game, uid);
    const firstCycle = live.dischargeCycleId.replace(/#\d+$/, "#1");
    assert.notEqual(firstCycle, live.dischargeCycleId);
    game.run("addScheduledEvent")("followup", 760, {
        cycleId: firstCycle,
        snapshot: {
            sourceUid: uid,
            cycleId: firstCycle,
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

    game.run("advanceTime")(20, "standby");

    const clones = game.state.patients.filter(item => item.isFollowup);
    assert.equal(clones.length, 0, "a stale cycle's follow-up must never spawn");
    assert.equal(describeLive(game, live.caseId).length, 1, "cycle #2 keeps a single live record");
    assert.equal(game.state.returnHospitalCount, 2, "only cycle #2's own monitor decided the return");
    assert.equal(followupEvents(game).length, 0);
});

// ---------------------------------------------------------------------------
// E. Save / load
// ---------------------------------------------------------------------------

test("a deferred follow-up survives save and load and resolves exactly once", () => {
    const { game, uid } = startGame(NO_RETURN);
    scheduleFollowupAt(game, uid, 741);
    runSchedulerAt(game, 741);

    const deferred = followupEvents(game);
    assert.equal(deferred.length, 1);
    assert.equal(deferred[0].deferred, true);
    game.run("saveGame")();
    const raw = game.sandbox.localStorage.getItem("dutyDoctorSim.save.v1");
    assert.ok(raw, "the deferred event must be persisted");
    const saved = JSON.parse(raw);
    assert.equal(saved.activeRun.scheduledEvents.filter(event => event.type === "followup").length, 1);

    const restored = createGame({ storage: [["dutyDoctorSim.save.v1", raw]] });
    restored.run("loadGame")();
    restored.run("resumeActiveRun")();
    const restoreUid = patientById(restored, uid);
    assert.equal(
        restoreUid.dischargeCycleId,
        saved.activeRun.patients.find(item => item.uid === uid).dischargeCycleId,
        "the cycle identity survives the round trip"
    );
    assert.equal(followupEvents(restored).length, 1);
    assert.equal(followupEvents(restored)[0].deferred, true);

    restored.run("advanceTime")(5, "standby");

    const live = describeLive(restored, restoreUid.caseId);
    assert.equal(live.length, 1);
    assert.equal(live[0].isFollowup, true);
    assert.equal(followupEvents(restored).length, 0);

    restored.run("advanceTime")(20, "standby");
    assert.equal(describeLive(restored, restoreUid.caseId).length, 1, "no second clone after the restore");
    assert.equal(notificationsOfType(restored, "followup").length, 1);
});

test("a save taken after a monitor-triggered cancellation cannot resurrect the follow-up", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    scheduleFollowupAt(game, uid, 745);
    game.run("advanceTime")(5, "standby");
    assert.equal(game.state.returnHospitalCount, 1);
    assert.equal(followupEvents(game).length, 0);

    const raw = game.sandbox.localStorage.getItem("dutyDoctorSim.save.v1");
    const restored = createGame({ storage: [["dutyDoctorSim.save.v1", raw]] });
    restored.run("loadGame")();
    restored.run("resumeActiveRun")();

    assert.equal(followupEvents(restored).length, 0, "the cancelled event stays cancelled");
    restored.run("advanceTime")(30, "standby");
    assert.equal(restored.state.returnHospitalCount, 1);
    assert.equal(liveRecordsFor(restored, uid), 1);
});

function liveRecordsFor(game, uid) {
    const patient = patientById(game, uid);
    return game.state.patients.filter(item =>
        item.caseId === patient.caseId && (item.status === "active" || item.status === "waiting")
    ).length;
}

test("a save written before discharge cycles existed still links its pending follow-up to its own monitor", () => {
    const { game, uid } = startGame(NO_RETURN);
    scheduleFollowupAt(game, uid, 741);
    runSchedulerAt(game, 741);
    game.run("saveGame")();

    const raw = JSON.parse(game.sandbox.localStorage.getItem("dutyDoctorSim.save.v1"));
    // Strip every trace of the cycle token, as an old save would have it.
    raw.activeRun.patients.forEach(item => {
        delete item.dischargeCycleId;
        delete item.dischargeCycleSeq;
        if (item.postDischargeMonitor) delete item.postDischargeMonitor.cycleId;
    });
    raw.activeRun.scheduledEvents.forEach(event => {
        delete event.cycleId;
        if (event.snapshot) delete event.snapshot.cycleId;
    });

    const restored = createGame({ storage: [["dutyDoctorSim.save.v1", JSON.stringify(raw)]] });
    restored.run("loadGame")();
    restored.run("resumeActiveRun")();

    const patient = patientById(restored, uid);
    assert.ok(patient.dischargeCycleId, "a cycle identity is adopted from the stored monitor");
    assert.equal(patient.postDischargeMonitor.cycleId, patient.dischargeCycleId);
    assert.equal(followupEvents(restored)[0].cycleId, patient.dischargeCycleId);
    assert.equal(followupEvents(restored)[0].deferred, true, "the pending event keeps its deferral");

    restored.run("advanceTime")(5, "standby");
    assert.equal(patientById(restored, uid).status, "discharged");
    assert.equal(restored.state.returnHospitalCount, 0);
    const live = describeLive(restored, patientById(restored, uid).caseId);
    assert.equal(live.length, 1);
    assert.equal(live[0].isFollowup, true, "the migrated event still delivers the legacy follow-up once");
    assert.equal(followupEvents(restored).length, 0);
});

// ---------------------------------------------------------------------------
// F. Beds and the waiting queue
// ---------------------------------------------------------------------------

test("a return with every bed taken keeps one live record in the queue and cancels the follow-up", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW, { fillBeds: true });
    assert.equal(game.run("findReturnSlot")(), null, "fixture must occupy every slot");
    scheduleFollowupAt(game, uid, 741);

    game.run("advanceTime")(5, "standby");

    const waiting = patientById(game, uid);
    assert.equal(waiting.status, "waiting");
    assert.equal(waiting.returnCount, 1);
    assert.equal(game.state.returnHospitalCount, 1);
    assert.ok(game.state.waitingQueue.includes(uid));
    assert.equal(game.state.patients.filter(item => item.isFollowup).length, 0);
    assert.equal(followupEvents(game).length, 0);
});

test("a follow-up with every bed taken waits in the queue exactly once", () => {
    const { game, uid } = startGame(NO_RETURN, { fillBeds: true });
    scheduleFollowupAt(game, uid, 741);

    game.run("advanceTime")(5, "standby");

    const clones = game.state.patients.filter(item => item.isFollowup);
    assert.equal(clones.length, 1);
    assert.equal(clones[0].status, "waiting");
    assert.ok(game.state.waitingQueue.includes(clones[0].uid));
    assert.equal(game.state.waitingQueue.filter(id => id === clones[0].uid).length, 1);
    assert.equal(game.state.returnHospitalCount, 0);
});

// ---------------------------------------------------------------------------
// G. Preserved history and counters
// ---------------------------------------------------------------------------

test("the surviving record keeps diagnosis and examination history after the collision is resolved", () => {
    const { game, uid } = startGame(RETURN_WITHIN_WINDOW);
    const live = patientById(game, uid);
    live.diagnosisId = "iga";
    live.diagnosisCorrect = true;
    live.diagnosisScored = true;
    live.examsDone = [{ id: "ua", displayName: "尿常规", result: "镜下血尿" }];
    live.hasSeenPhysicalExam = true;
    scheduleFollowupAt(game, uid, 741);

    game.run("advanceTime")(5, "standby");

    const returned = patientById(game, uid);
    assert.equal(returned.isReturned, true);
    assert.equal(returned.diagnosisId, "iga");
    assert.deepEqual(returned.examsDone.map(exam => exam.id), ["ua"]);
    assert.equal(returned.hasSeenPhysicalExam, true);
    assert.equal(game.state.patients.filter(item => item.isFollowup).length, 0);
    assert.equal(notificationsOfType(game, "return_urgent").length, 1);
});
