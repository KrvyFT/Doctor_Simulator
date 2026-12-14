const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const expectedScripts = [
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

test("entry point loads separated styles and scripts in dependency order", () => {
    const html = read("index.html");
    assert.match(html, /href="css\/styles\.css"/);
    assert.doesNotMatch(html, /<style[\s>]/i);
    assert.doesNotMatch(html, /<script>\s*[\s\S]*?<\/script>/i);

    const actualScripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
    assert.deepEqual(actualScripts, expectedScripts);
    assert.equal(fs.existsSync(path.join(root, "js/game.js")), false);
});

test("runtime still loads the external case database", () => {
    const bootstrap = read("js/bootstrap.js");
    assert.match(bootstrap, /script\.src\s*=\s*['"]data\/cases\.js['"]/);
    assert.match(bootstrap, /DOMContentLoaded['"],\s*initGame/);
    assert.ok(fs.existsSync(path.join(root, "data/cases.js")));
});

test("all extracted modules are present and non-empty", () => {
    for (const file of expectedScripts) {
        assert.ok(fs.existsSync(path.join(root, file)), file + " should exist");
        assert.ok(read(file).trim().length > 0, file + " should not be empty");
    }
    assert.ok(read("css/styles.css").length > 10000);
    const clinical = read("js/clinical-actions.js");
    assert.match(clinical, /GameScoring\.applyDiagnosisResult/);
    assert.match(clinical, /GameScoring\.isTreatmentResolved\(p\)/);
    assert.match(clinical, /GameScoring\.recordTreatmentSuccess\(p, gameState\)/);
});

test("return-hospital penalty is shared by final scoring and settlement display, not shift rating", () => {
    const shiftEngine = read("js/shift-engine.js");
    const screens = read("js/screens.js");
    assert.match(shiftEngine, /GameScoring\.getReturnHospitalPenalty\(gameState\.returnHospitalCount\)/);
    assert.doesNotMatch(shiftEngine, /returnPenalty/);
    assert.match(screens, /Math\.abs\(GameScoring\.getReturnHospitalPenalty\(gameState\.returnHospitalCount\)\)/);
    assert.match(screens, /基础分 -/);
    assert.match(screens, /受难度倍率影响/);
});
