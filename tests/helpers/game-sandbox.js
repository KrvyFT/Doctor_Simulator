const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..", "..");

// Mirror the browser load order from index.html.
const SCRIPTS = [
    "js/scoring.js",
    "js/data/catalogs.js",
    "js/patient-identity.js",
    "js/game-state.js",
    "js/game-rules.js",
    "js/audio.js",
    "js/notifications.js",
    "js/encyclopedia.js",
    "js/shift-engine.js",
    "js/patient-flow.js",
    "js/clinical-actions.js",
    "js/persistence.js",
    "js/screens.js"
];

function createElement(id) {
    const element = {
        id,
        children: [],
        _html: "",
        textContent: "",
        value: "",
        dataset: {},
        disabled: false,
        style: { setProperty() {}, removeProperty() {} },
        classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
        addEventListener() {},
        removeEventListener() {},
        appendChild(child) { this.children.push(child); },
        querySelector() { return null; },
        querySelectorAll() { return []; },
        getBoundingClientRect() { return { top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0 }; },
        focus() {},
        closest() { return null; },
        setAttribute() {}
    };
    Object.defineProperty(element, "innerHTML", {
        get() { return this._html; },
        set(value) { this._html = String(value); }
    });
    return element;
}

// Minimal DOM/localStorage stand-in so the real classic-script modules can run
// in Node. Timers are collected instead of fired, so nothing races the test.
function createGame(options = {}) {
    const elements = new Map();
    const stored = new Map(options.storage || []);
    const document = {
        documentElement: createElement("html"),
        body: createElement("body"),
        head: { appendChild() {} },
        getElementById(id) {
            if (!elements.has(id)) elements.set(id, createElement(id));
            return elements.get(id);
        },
        querySelector() { return null; },
        querySelectorAll() { return []; },
        createElement() { return createElement("created"); },
        addEventListener() {},
        removeEventListener() {}
    };
    const sandbox = {
        console,
        document,
        localStorage: {
            getItem(key) { return stored.has(key) ? stored.get(key) : null; },
            setItem(key, value) { stored.set(key, String(value)); },
            removeItem(key) { stored.delete(key); }
        },
        setTimeout() { return 1; },
        clearTimeout() {},
        scrollTo() {},
        matchMedia() { return { matches: false }; },
        confirm() { return false; }
    };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);

    for (const file of SCRIPTS) {
        vm.runInContext(fs.readFileSync(path.join(ROOT, file), "utf8"), sandbox, { filename: file });
    }
    vm.runInContext(fs.readFileSync(path.join(ROOT, "data/cases.js"), "utf8"), sandbox, { filename: "data/cases.js" });
    vm.runInContext("gameState.caseDataLoaded = true;", sandbox);

    return {
        sandbox,
        state: vm.runInContext("gameState", sandbox),
        run(expression) { return vm.runInContext(expression, sandbox); }
    };
}

// A deterministic shift: fixed clock, fixed department, empty counters.
function resetRun(game, overrides = {}) {
    Object.assign(game.state, {
        screen: "game",
        mode: "campaign",
        difficulty: "normal",
        department: "nephrology",
        shiftType: "day",
        shiftNumber: 1,
        startMinutes: 480,
        endMinutes: 1020,
        gameMinutes: 600,
        slotCap: 12,
        patients: [],
        waitingQueue: [],
        scheduledEvents: [],
        usedCaseIds: game.run("new Set()"),
        notifications: [],
        selectedPatientId: null,
        shiftRating: 100,
        score: 0,
        returnHospitalCount: 0,
        deaths: 0,
        criticalDeaths: 0,
        unstableDischarges: 0,
        finishedDiagnosesCount: 0,
        handoffTips: [],
        usedHintsThisShift: false,
        runFlags: { usedHints: false },
        overtimeActive: false
    }, overrides);
    return game.state;
}

module.exports = { createGame, resetRun, ROOT, SCRIPTS };
