import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { estimateOriginGb } from "../src/lib/cdn-origin-model.js";
test("byte model reconciles worked CDN example and zero/full byte cache cases", () => {
  assert.ok(Math.abs(estimateOriginGb(10000, 90, 10) - 1100) < 1e-9);
  assert.ok(Math.abs(500 + 100 + estimateOriginGb(10000, 90, 10) * .08 - 688) < 1e-9);
  assert.equal(estimateOriginGb(100, 100, 10), 0);
  assert.equal(estimateOriginGb(100, 0, 0), 100);
  assert.equal(estimateOriginGb(100, 9, 0), 91);
});
test("UI and guide distinguish byte hits from request hits without changing saved keys", () => {
  const component = readFileSync(new URL("../src/components/calculators/CdnCostPlanner.tsx", import.meta.url), "utf8");
  assert.match(component, /Byte cache hit rate/);
  assert.match(component, /Peak byte hit rate/);
  assert.match(component, /CdnCostPlanner.cacheHitRatePct/);
  assert.match(component, /estimateOriginGb\(edgeGbPerMonth, cacheHitRatePct/);
  const guide = readFileSync(new URL("../src/pages/guides/cdn-costs.astro", import.meta.url), "utf8");
  assert.match(guide, /Fictional workload and rates/);
  assert.match(guide, /\$1,588/);
  assert.doesNotMatch(guide, /Keep the CDN guide cluster separated on purpose|pages look low-trust/);
});