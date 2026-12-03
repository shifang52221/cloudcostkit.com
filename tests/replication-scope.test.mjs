import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
test("replication helper actions and subtotal disclose their actual scope", () => {
  const component = readFileSync(new URL("../src/components/calculators/StorageReplicationCost.tsx", import.meta.url), "utf8");
  assert.match(component, /Apply events as GB\/day/);
  assert.match(component, /Apply daily GB as monthly volume/);
  assert.match(component, /Movement\/feature fee subtotal/);
  assert.match(component, /Helper inputs are not saved/);
  assert.doesNotMatch(component, />\s*Use estimate\s*</);
});