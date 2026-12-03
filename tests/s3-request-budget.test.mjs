import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sumRequestRows } from "../src/lib/s3-request-model.js";
test("request fees sum without capacity cost and honor per-request units", () => {
  const r = sumRequestRows([{ enabled: true, count: 50e6, rate: .0004, unit: 1000 }, { enabled: true, count: 5e6, rate: .005, unit: 1000 }]);
  assert.equal(r.total, 45);
  for (const [unit, rate] of [[1000, .005], [10000, .05], [1000000, 5]]) {
    assert.equal(sumRequestRows([{ enabled: true, count: 5e6, rate, unit }]).total, 25);
  }
});
test("invalid enabled rows block totals but excluded lines do not contribute", () => {
  assert.equal(sumRequestRows([{ enabled: false, count: -1, rate: -1, unit: 0 }]).total, 0);
  for (const count of [-1, .5, Infinity, NaN]) assert.ok(sumRequestRows([{ enabled: true, count, rate: 1, unit: 1000 }]).error);
});
test("request-only page no longer mounts the generic storage calculator", () => {
  const page = readFileSync(new URL("../src/pages/calculators/s3-request-cost-calculator.astro", import.meta.url), "utf8");
  assert.match(page, /<S3RequestWorksheet client:load/);
  assert.doesNotMatch(page, /ObjectStorageCostCalculator/);
});
test("breakdown pairs each operation with a right-aligned fee in a semantic table", () => {
  const component = readFileSync(new URL("../src/components/calculators/S3RequestCost.tsx", import.meta.url), "utf8");
  assert.match(component, /data-s3-request-breakdown/);
  assert.match(component, /scope="row"/);
  assert.match(component, /<td className="num">/);
  assert.doesNotMatch(component, /<dl>/);
});