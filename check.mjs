// Self-check for the game logic in index.html. Run: node check.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const src = html.split("/*logic*/")[1].split("/*/logic*/")[0];
const { PROMPTS, deck, ranking } = new Function(src + ";return {PROMPTS,deck,ranking}")();

assert.equal(new Set(PROMPTS.map(p => p[0])).size, PROMPTS.length, "duplicate prompt");
assert.equal(new Set(PROMPTS.map(p => p[1])).size, PROMPTS.length, "duplicate title");

const recent = [PROMPTS[0][0], PROMPTS[1][0]];
const d = deck(recent);
assert.equal(d.length, PROMPTS.length);
assert.deepEqual(d.slice(-2).map(p => p[0]).sort(), [...recent].sort());

const r = ranking(["A", "B", "C"], { 2: ["x", "y"], 0: ["z"] });
assert.deepEqual(r.map(x => x.n), ["C", "A", "B"]);
assert.deepEqual(ranking(["A", "B"], {}).map(x => x.n), ["A", "B"]);

console.log(`ok — ${PROMPTS.length} prompts`);
