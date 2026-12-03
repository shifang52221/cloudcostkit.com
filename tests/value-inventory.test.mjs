import test from "node:test";
import assert from "node:assert/strict";
import { parseCsv, routePath, inspectPage } from "../scripts/lib/value-inventory.mjs";
test("CSV parser preserves multilingual quoted commas, multiline queries and BOM", () => {
  assert.deepEqual(parseCsv('\uFEFF网页,点击\r\n"a,b\nc",2\r\n"say ""hi""",3'), [["网页", "点击"], ["a,b\nc", "2"], ['say "hi"', "3"]]);
  assert.throws(() => parseCsv('"unclosed'), /Unclosed/);
});
test("routes ignore parameters and normalize trailing slash", () => {
  assert.equal(routePath("https://cloudcostkit.com/guides/acr?x=1"), "/guides/acr/");
  assert.equal(routePath("/"), "/");
});
test("source inspection separates facts from unassessed disposition", () => {
  const p = inspectPage('import { X } from "../../components/calculators/X"; const title = "A"; <CalculatorLayout canonicalPath="/calculators/a"><h2>Input <em>help</em></h2>', 'calculators/a.astro');
  assert.equal(p.route, "/calculators/a/");
  assert.equal(p.role, "calculator");
  assert.deepEqual(p.components, ["X"]);
  assert.equal(p.disposition, "hold pending task review");
  assert.deepEqual(p.headings, ["Input help"]);
});