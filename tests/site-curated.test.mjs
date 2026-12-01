import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateBundle } from "../scripts/lib/validate-bundle.mjs";

const dir = "content/curated";
const read = (p) => JSON.parse(readFileSync(`${dir}/${p}`, "utf8"));

test("the curated bundle is valid and leads with the hiring-manager lineup", () => {
  validateBundle(dir);
  assert.deepEqual(read("bundle.json").records.projects, [
    "holsons-produce",
    "ares-engineering-workflow",
    "know-your-vote",
    "chazak-solutions",
    "aristocrat",
    "output-engine",
    "herculean",
  ]);
});

test("curated copy carries no private email address or phone number", () => {
  const text = readFileSync(`${dir}/projects/holsons-produce.json`, "utf8") + JSON.stringify(read("profile.json"));
  assert.doesNotMatch(text, /@[a-z0-9-]+\.[a-z]{2,}|\(\d{3}\)\s?\d{3}-\d{4}/i);
});
