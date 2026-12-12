const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("entry point loads separated styles and scripts", () => {
    const html = read("index.html");
    assert.match(html, /href="css\/styles\.css"/);
    assert.match(html, /src="js\/scoring\.js"/);
    assert.match(html, /src="js\/game\.js"/);
    assert.doesNotMatch(html, /<style[\s>]/i);
    assert.doesNotMatch(html, /<script>\s*[\s\S]*?<\/script>/i);
});

test("runtime still loads the external case database", () => {
    const js = read("js/game.js");
    assert.match(js, /script\.src\s*=\s*['"]data\/cases\.js['"]/);
    assert.match(js, /DOMContentLoaded['"],\s*initGame/);
    assert.ok(fs.existsSync(path.join(root, "data/cases.js")));
});

test("split assets are non-empty and scoring rules are wired into gameplay", () => {
    assert.ok(read("css/styles.css").length > 10000);
    const js = read("js/game.js");
    assert.match(js, /GameScoring\.applyDiagnosisResult/);
    assert.match(js, /GameScoring\.isTreatmentResolved\(p\)/);
    assert.match(js, /GameScoring\.recordTreatmentSuccess\(p, gameState\)/);
});
