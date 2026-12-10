import { before, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildSite, page } from "./helpers.mjs";

let production, preview;
const resume = JSON.parse(readFileSync("src/data/resume.json", "utf8"));
before(() => {
  production = buildSite();
  preview = buildSite(undefined, { PREVIEW: "1" });
});

test("resume shows the supplied bundle's projects and skills, with valid detail links", () => {
  const html = page(production, "resume/index.html");
  for (const [slug, name] of [["alpha-tool", "Alpha Tool"], ["beta-site", "Beta Site"], ["gamma-lib", "Gamma Lib"]]) {
    assert.ok(html.includes(name));
    assert.ok(html.includes(`href="/tech/${slug}"`));
    assert.ok(page(production, `tech/${slug}/index.html`));
  }
  assert.match(html, /Builds small web tools/);
  assert.match(html, /<li(?:\s[^>]*)?>python<\/li>/);
  assert.match(html, /<li(?:\s[^>]*)?>sql<\/li>/);
});

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("'", "&#39;");

test("Jason-entered career copy renders in production with dates, education and in-progress credentials", () => {
  const html = page(production, "resume/index.html");
  assert.ok(!html.includes("Career details are a draft for review"));
  for (const entry of resume.experience) {
    assert.ok(html.includes(esc(entry.organization)), `missing organization: ${entry.organization}`);
    assert.ok(html.includes(entry.dates));
  }
  for (const line of resume.education) assert.ok(html.includes(esc(line)), `missing education: ${line}`);
  assert.match(html, /<h3(?:\s[^>]*)?>In progress<\/h3>/);
  assert.ok(!html.includes(resume.source));
});

test("resume groups bundle skills, puts unlisted skills under More, and lists interests", () => {
  const html = page(production, "resume/index.html");
  const skills = html.slice(html.indexOf('id="skills"'), html.indexOf('id="interests"'));
  // Fixture skills: "python" matches the Languages & data group case-insensitively; "sql" is in no group.
  assert.match(skills, /<h3[^>]*>Languages &amp; data<\/h3>\s*<ul[^>]*><li[^>]*>python<\/li><\/ul>/);
  assert.match(skills, /<h3[^>]*>More<\/h3>\s*<ul[^>]*><li[^>]*>sql<\/li><\/ul>/);
  assert.doesNotMatch(skills, /<h3[^>]*>Cloud<\/h3>/, "empty groups are hidden");
  assert.match(html, /id="interests"[\s\S]*<li[^>]*>maps<\/li>/);
});

test("resume contact card shows email and LinkedIn, and the nav reaches every section", () => {
  const html = page(production, "resume/index.html");
  assert.match(html, /href="mailto:jasonjosephit@gmail\.com"[^>]*>jasonjosephit@gmail\.com<\/a>/);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/jasonjosephit\/"[^>]*>LinkedIn<\/a>/);
  for (const id of ["experience", "selected-projects", "community", "skills", "education"]) {
    assert.match(html, new RegExp(`href="#${id}"`), `nav link to #${id}`);
    assert.match(html, new RegExp(`id="${id}"`), `section #${id}`);
  }
});

test("resume is discoverable from tech and marks the correct navigation destination", () => {
  const resumeHtml = page(production, "resume/index.html");
  assert.match(resumeHtml, /aria-label="Resume navigation"/);
  assert.match(resumeHtml, /href="#selected-projects"/);
  assert.match(page(production, "tech/index.html"), /href="\/resume"/);
  assert.doesNotMatch(resumeHtml, /href="\/tech" aria-current="page"/);
  assert.match(resumeHtml, /id="print-resume"/);
});


test("website resume has its separate layout and full project record", () => {
  const html = page(preview, "resume/index.html");
  assert.match(html, /class="resume-site"/);
  assert.doesNotMatch(html, /data-current-field|class="chat-panel/);
  assert.match(html, /Print full resume/);
  assert.match(html, /Community leadership/);
});
