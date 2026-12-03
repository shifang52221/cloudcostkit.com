import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

// Execute the production TypeScript formulas without a build or generated files.
function moduleUrl(relativePath) {
  const source = readFileSync(new URL(relativePath, import.meta.url), "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText.replace('"../math"', JSON.stringify(mathUrl));
  return `data:text/javascript;base64,${Buffer.from(js).toString("base64")}`;
}
const mathUrl = `data:text/javascript;base64,${Buffer.from(ts.transpileModule(
  readFileSync(new URL("../src/lib/math.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.ESNext } },
).outputText).toString("base64")}`;
const { estimateObjectStorageCost } = await import(moduleUrl("../src/lib/calc/storage.ts"));
const { estimateComputeCost } = await import(moduleUrl("../src/lib/calc/compute.ts"));
const { throughputToMonthlyTransferGb } = await import(moduleUrl("../src/lib/calc/units.ts"));
const { estimateApiTransfer } = await import(moduleUrl("../src/lib/calc/apiTransfer.ts"));
const { estimateK8sResources } = await import(moduleUrl("../src/lib/calc/k8s.ts"));
const { estimateApiGatewayCost } = await import(moduleUrl("../src/lib/calc/apiGateway.ts"));
const { estimateSesCost } = await import(moduleUrl("../src/lib/calc/ses.ts"));
const { estimateSnsCost } = await import(moduleUrl("../src/lib/calc/sns.ts"));
const { estimateLogCost } = await import(moduleUrl("../src/lib/calc/logs.ts"));
const { estimateLogScanCost } = await import(moduleUrl("../src/lib/calc/logScan.ts"));
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} != ${expected}`);

test("linked log workload shares volume and explicitly adds independent scan charges", () => {
  const base = { gbPerDayIngest: 50, retentionDays: 30, ingestPricePerGbUsd: .5, storagePricePerGbMonthUsd: .03, daysPerMonth: 30 };
  const log = estimateLogCost(base);
  near(log.ingestCostUsd, 750);
  near(log.storageCostUsd, 45);
  near(log.totalMonthlyUsd, 795);
  near(log.totalMonthlyUsd + estimateLogScanCost({ gbScannedPerDay: 100, pricePerGbUsd: .005, daysPerMonth: 30 }).monthlyCostUsd, 810);
  near(estimateLogCost({ ...base, gbPerDayIngest: 100 }).totalMonthlyUsd, 1590);
});

test("AWS effective-rate worksheets use explicit decimal payload units", () => {
  const api = estimateApiGatewayCost({ requestsPerMonth: 1e6, avgResponseKb: 1, pricePerMillionRequestsUsd: 3.5, egressPricePerGbUsd: 0.09 });
  near(api.transferGb, 1);
  near(api.totalCostUsd, 3.59);
  const ses = estimateSesCost({ emailsPerMonth: 2e6, avgEmailKb: 32, pricePer1000EmailsUsd: 0.1, egressPricePerGbUsd: 0.12 });
  near(ses.transferGb, 64);
  near(ses.totalCostUsd, 207.68);
  const sns = estimateSnsCost({ publishesPerMonth: 1e6, deliveriesPerMonth: 2e6, avgPayloadKb: 10, pricePerMillionPublishesUsd: 0.5, pricePerMillionDeliveriesUsd: 0.6, egressPricePerGbUsd: 0.09 });
  near(sns.transferGb, 20);
  near(sns.totalCostUsd, 3.5);
});

test("decimal throughput and API payload units reconcile", () => {
  near(throughputToMonthlyTransferGb({ mbps: 8, utilizationPct: 100, hoursPerDay: 24, daysPerMonth: 30 }).gbTransferred, 2592);
  near(estimateApiTransfer({ requestsPerDay: 1e6, avgResponseKb: 1, daysPerMonth: 30 }).totalGb, 30);
  near(estimateApiTransfer({ requestsPerDay: 2e6, avgResponseKb: 15 }).totalGb, 912);
});

test("whole Pods cannot be split between nodes", () => {
  const input = { pods: 3, cpuRequestMillicores: 2000, memRequestMiB: 512,
    cpuLimitMillicores: 2000, memLimitMiB: 512, nodeCpuCores: 4, nodeMemGiB: 16, nodeAllocatablePct: 0.9 };
  assert.equal(estimateK8sResources(input).nodesNeededForRequests, 3);
  const impossible = estimateK8sResources({ ...input, pods: 1, cpuRequestMillicores: 8000 });
  assert.equal(impossible.isSchedulable, false);
  assert.equal(impossible.nodesNeededForRequests, null);
  assert.equal(estimateK8sResources({ ...input, memRequestMiB: 32768 }).isSchedulable, false);
  assert.equal(estimateK8sResources({ ...input, pods: 0, cpuRequestMillicores: 8000 }).nodesNeededForRequests, 0);
  assert.equal(estimateK8sResources({ ...input, cpuRequestMillicores: 0, memRequestMiB: 0, maxPodsPerNode: 2 }).nodesNeededForRequests, 2);
});

test("storage worked example reconciles requests, egress and changed downloads", () => {
  const result = estimateObjectStorageCost({ averageStoredGb: 5000, storagePricePerGbMonthUsd: 0.023,
    getRequestsPerMonth: 5_000_000, putRequestsPerMonth: 500_000,
    getPricePer1kUsd: 0.0004, putPricePer1kUsd: 0.005 });
  near(result.storageCostUsd, 115);
  near(result.getCostUsd, 2);
  near(result.putCostUsd, 2.5);
  near(result.totalMonthlyUsd, 119.5);
  near(result.totalMonthlyUsd + 500 * 0.09, 164.5);
  near(result.totalMonthlyUsd + 1000 * 0.09, 209.5);
});

test("linked storage preserves request subtotal and zero cost behavior", () => {
  const zero = estimateObjectStorageCost({ averageStoredGb: 0, storagePricePerGbMonthUsd: .023,
    getRequestsPerMonth: 0, putRequestsPerMonth: 0, getPricePer1kUsd: .0004, putPricePer1kUsd: .005 });
  near(zero.totalMonthlyUsd, 0);
  const source = readFileSync(new URL("../src/components/calculators/LinkedStorageBudget.tsx", import.meta.url), "utf8");
  assert.match(source, /data-storage-breakdown/);
  assert.match(source, /<td className="num">/);
  assert.match(source, /LinkedStorage.includeEgress", false/);
  const page = readFileSync(new URL("../src/pages/calculators/storage-pricing-calculator.astro", import.meta.url), "utf8");
  assert.match(page, /<LinkedStorageBudget client:load/);
  assert.doesNotMatch(page, /<ObjectStorageCostCalculator|<DataEgressCostCalculator/);
});

test("negative storage inputs do not produce negative bills", () => {
  const result = estimateObjectStorageCost({ averageStoredGb: -1, storagePricePerGbMonthUsd: -1,
    getRequestsPerMonth: -1, putRequestsPerMonth: -1, getPricePer1kUsd: -1, putPricePer1kUsd: -1 });
  near(result.totalMonthlyUsd, 0);
});

test("compute charges follow running hours, not CPU activity", () => {
  const base = { instances: 1, pricePerHourUsd: 0.1, utilizationPct: 100, daysPerMonth: 30 };
  near(estimateComputeCost({ ...base, hoursPerDay: 24 }).monthlyCostUsd, 72);
  near(estimateComputeCost({ ...base, hoursPerDay: 8 }).monthlyCostUsd, 24);
  near(estimateComputeCost({ ...base, hoursPerDay: 24, utilizationPct: 0 }).monthlyCostUsd, 0);
});

test("shared calculator labels explain units and scope", () => {
  const storage = readFileSync(new URL("../src/components/calculators/ObjectStorageCost.tsx", import.meta.url), "utf8");
  assert.match(storage, /averageStoredGb, 0, 1e12\) \/ 1000/);
  assert.match(storage, /Monthly storage \+ requests subtotal/);
  assert.doesNotMatch(storage, /Estimated monthly total/);
  const compute = readFileSync(new URL("../src/components/calculators/ComputeInstanceCost.tsx", import.meta.url), "utf8");
  assert.match(compute, /Not CPU utilization/);
});