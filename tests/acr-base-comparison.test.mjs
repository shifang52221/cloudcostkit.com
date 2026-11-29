import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compareAcrBase } from "../src/lib/acr-base-model.js";
const snapshot = JSON.parse(readFileSync(new URL("../src/lib/acr-base-prices.json", import.meta.url), "utf8"));

test("ACR base comparison calculates dated rates without claiming a complete bill", () => {
  const result = compareAcrBase(snapshot.tiers, 30, "no", "no");
  assert.equal(result.error, null);
  result.options.forEach((x, i) => assert.ok(Math.abs(x.baseUsd - [4.998, 19.998, 49.998][i]) < 1e-9));
  assert.ok(result.options.every(x => x.eligibility === "possible"));
});

test("required Premium features exclude lower tiers and unknowns stay unresolved", () => {
  const required = compareAcrBase(snapshot.tiers, 31, "yes", "no");
  assert.equal(required.premiumRequired, true);
  assert.deepEqual(required.options.map(x => x.eligibility), ["excluded", "excluded", "possible"]);
  const unknown = compareAcrBase(snapshot.tiers, 30, "unknown", "unknown");
  assert.equal(unknown.unresolved, true);
  assert.ok(unknown.options.every(x => x.eligibility === "unconfirmed"));
});

test("invalid days and feature values stop before a recommendation", () => {
  assert.match(compareAcrBase(snapshot.tiers, 0, "no", "no").error, /days/);
  assert.match(compareAcrBase(snapshot.tiers, 30.5, "no", "no").error, /days/);
  assert.match(compareAcrBase(snapshot.tiers, 30, "maybe", "no").error, /Yes/);
});

test("page exposes price provenance and no longer uses invented ACR rate arithmetic", () => {
  const page = readFileSync(new URL("../src/pages/guides/azure-container-registry-pricing.astro", import.meta.url), "utf8");
  assert.match(page, /Azure Retail Prices API snapshot/);
  assert.match(page, /Dated base-price snapshot: East US \/ USD/);
  assert.doesNotMatch(page, /hypothetical excess rate is \$0\.003/);
  assert.match(page, /AcrBaseComparison client:load/);
});