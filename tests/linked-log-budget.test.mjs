import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = p => readFileSync(new URL(p, import.meta.url), "utf8");
test("log total page uses one linked island instead of independent calculators", () => {
  const page = read("../src/pages/calculators/log-cost-calculator.astro");
  assert.match(page, /<LinkedLogBudget client:load/);
  assert.doesNotMatch(page, /<LogIngestionCostCalculator|<LogRetentionStorageCostCalculator|<LogSearchScanCostCalculator/);
  const component = read("../src/components/calculators/LinkedLogBudget.tsx");
  assert.match(component, /Excluded, not assumed free/);
  assert.match(component, /not a first-month ramp-up/);
  assert.match(component, /aria-live="polite"/);
  assert.match(component, /data-log-breakdown/);
  assert.match(component, /<td className="num" data-log-ingest>/);
  assert.doesNotMatch(component, /<dl>/);
});