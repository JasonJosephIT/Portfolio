import { before, test } from "node:test";
import assert from "node:assert/strict";
import { buildSite, page } from "./helpers.mjs";

// "/" is the single-page portfolio: one scroll chapter per project, built from src/simple/home.html.
const LINEUP = ["Holson", "Ares", "Know Your Vote", "Chazak", "Aristocrat", "Output Engine", "Herculean"];

let html;
before(() => { html = page(buildSite(), "index.html"); });

test("/ is the single page with Jason's name, headline and contact links", () => {
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<h1[^>]*>[\s\S]*?Jason[\s\S]*?Joseph[\s\S]*?<\/h1>/);
  assert.match(html, /Solutions engineer and technical consultant/i);
  assert.match(html, /href="\/resume"/);
  assert.match(html, /href="https:\/\/github\.com\/JasonJosephIT"/);
  assert.doesNotMatch(html, /href="[^"]*\.html"/);
});

test("projects appear in the hiring-manager lineup order", () => {
  const at = LINEUP.map((name) => html.indexOf(name));
  at.forEach((i, n) => assert.ok(i >= 0, `${LINEUP[n]} missing`));
  assert.deepEqual([...at].sort((a, b) => a - b), at);
});

test("every project chapter carries the four beats", () => {
  for (const beat of [/What it is/gi, /Why I.m building it/gi, /Current stage/gi, /Where to find it/gi]) {
    assert.ok((html.match(beat) ?? []).length >= LINEUP.length, `${beat} on fewer than ${LINEUP.length} projects`);
  }
});

test("motion respects reduced-motion and the page has no template leftovers", () => {
  assert.match(html, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(html, /Villa Aurelia|Benvenuti|lorem ipsum/i);
});
