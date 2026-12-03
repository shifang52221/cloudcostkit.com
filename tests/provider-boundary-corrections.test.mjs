import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const page = name => readFileSync(new URL(`../src/pages/guides/${name}.astro`, import.meta.url), "utf8");
test("Blob separates redundancy-inclusive capacity from separately billed transfer", () => {
  const source = page("azure-blob-storage-pricing");
  assert.match(source, /Do not multiply a redundancy-inclusive capacity price/);
  assert.match(source, /geo-replication data transfer charge/);
  assert.match(source, /explicit second storage account/);
  assert.doesNotMatch(source, /Treat\s+replication as its own line: replicated GB-month/);
  assert.match(source, /storage\/common\/storage-redundancy/);
});
test("ECS answers standard orchestration fees and managed/external exceptions", () => {
  const source = page("aws-ecs-pricing");
  assert.match(source, /no additional ECS management fee/);
  assert.match(source, /ECS Managed Instances/);
  assert.match(source, /independent of the EC2 purchase option/);
  assert.match(source, /ECS Anywhere/);
  assert.match(source, /does not automatically\s+add Managed Instances or Anywhere fees/);
});