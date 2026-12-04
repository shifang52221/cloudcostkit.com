import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("egress example keeps unknown charges outside a labelled incomplete subtotal", () => {
  const s = readFileSync(new URL("../src/pages/guides/egress-costs.astro", import.meta.url), "utf8");
  assert.match(s, /Unknown — excluded/);
  assert.match(s, /Fictional usage and effective rates/);
  assert.doesNotMatch(s, /<h2>Guide first or calculator first\?|<h2>Guide vs calculator: keep/);
  assert.equal(1000 * .08 + 200 * .02 + 300 * .01, 87);
  assert.equal(87 + 100 * .03, 90);
});
test("log retention distinguishes continuous first-month growth from steady state", () => {
  const s = readFileSync(new URL("../src/pages/guides/log-retention-storage-cost.astro", import.meta.url), "utf8");
  assert.match(s, /receives exactly 10 decimal GB\/day continuously/);
  assert.match(s, /not legal, compliance or security retention requirements/);
  assert.equal((0 + 10 * 30) / 2 * .02, 3);
  assert.equal(10 * 30 * .02, 6);
});