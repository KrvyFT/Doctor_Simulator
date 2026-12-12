const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const scripts = [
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
    "js/screens.js",
    "js/bootstrap.js"
];

test("all classic-script modules evaluate together in browser load order", () => {
    const sandbox = {
        console,
        document: { addEventListener() {} },
        setTimeout,
        clearTimeout
    };
    sandbox.window = sandbox;
    const context = vm.createContext(sandbox);

    for (const file of scripts) {
        const source = fs.readFileSync(path.join(root, file), "utf8");
        assert.doesNotThrow(() => vm.runInContext(source, context, { filename: file }), file);
    }

    const result = vm.runInContext(
        "({ scoring: typeof GameScoring, departments: DEPARTMENTS.length, " +
        "drugs: DRUGS.length, gameState: typeof gameState, " +
        "initGame: typeof initGame, renderScreen: typeof renderScreen, " +
        "advanceTime: typeof advanceTime, evaluateTreatment: typeof evaluateTreatment })",
        context
    );
    assert.equal(result.scoring, "object");
    assert.ok(result.departments >= 10);
    assert.ok(result.drugs >= 10);
    assert.equal(result.gameState, "object");
    assert.equal(result.initGame, "function");
    assert.equal(result.renderScreen, "function");
    assert.equal(result.advanceTime, "function");
    assert.equal(result.evaluateTreatment, "function");
});
