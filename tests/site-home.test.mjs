import { before, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { buildSite, page } from "./helpers.mjs";

// "/" is the single-page portfolio: one scroll chapter per project, built from src/simple/home.html.
const LINEUP = ["Holson", "Ares", "Know Your Vote", "Chazak", "Aristocrat", "Output Engine", "Herculean"];

let out, html;
before(() => { out = buildSite(); html = page(out, "index.html"); });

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

test("contact offers the public email and LinkedIn, and no page keeps the placeholder address", () => {
  assert.match(html, /<a[^>]*href="mailto:jasonjosephit@gmail\.com"[^>]*>\s*jasonjosephit@gmail\.com/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/jasonjosephit\/"/);
  assert.doesNotMatch(html, /<a[^>]*href="https:\/\/jasonjoseph\.info"/, "contact must not link the site to itself");
  const pages = readdirSync(out, { recursive: true }).filter((f) => String(f).endsWith(".html"));
  assert.ok(pages.length > 3);
  for (const f of pages) assert.doesNotMatch(page(out, String(f)), /hello@example\.com|address pending/, String(f));
});

test("the page opens as the book cover: wide art on wide screens, 2:3 art on phones", () => {
  const banner = html.slice(html.indexOf('<div class="hero-banner"'), html.indexOf('<div class="hero__inner">'));
  assert.match(banner, /<source media="\(min-width: 860px\)" type="image\/webp" srcset="\/cover-wide-1600\.webp 1600w, \/cover-wide-2560\.webp 2560w"/);
  assert.match(banner, /<source type="image\/webp" srcset="\/cover-800\.webp 800w, \/cover-1600\.webp 1600w"/);
  assert.match(banner, /<img class="hero-banner__art" src="\/cover-800\.png"/);
  assert.match(banner, /<h1 class="hero-banner__title">/);
  assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, "one h1");
  assert.doesNotMatch(html, /class="book-cover-wrap"|cover\.jpg/);
  for (const f of ["cover-800.webp", "cover-1600.webp", "cover-800.png", "cover-wide-1600.webp", "cover-wide-2560.webp", "cover-wide-1600.png"]) {
    assert.ok(existsSync(join(out, f)), f);
  }
});

test("the cover continues down the page: dark sections and the scroll-drawn energy lines", () => {
  assert.doesNotMatch(html, /class="chapter chapter--light"/);
  assert.equal((html.match(/class="chapter chapter--dark"/g) ?? []).length, LINEUP.length);
  assert.match(html, /<div class="energy-lines" aria-hidden="true"><\/div>/);
  assert.match(html, /function strandX\(/);
  assert.match(html, /prefers-reduced-motion: reduce/);
});
