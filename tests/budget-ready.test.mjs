import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import React from "react";
import { renderToString } from "react-dom/server";
import ts from "typescript";
test("server-rendered worksheet is explicitly not ready and controls are disabled", () => {
  const source = readFileSync(new URL("../src/components/calculators/BudgetReady.tsx", import.meta.url), "utf8");
  const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React, esModuleInterop: true } }).outputText;
  const exports = {};
  vm.runInNewContext(output, { exports, require: () => React });
  const html = renderToString(React.createElement(exports.BudgetReady, null, React.createElement("input", { defaultValue: "50" })));
  assert.match(html, /data-budget-ready="false"/);
  assert.match(html, /aria-busy="true"/);
  assert.match(html, /<fieldset disabled=""/);
  assert.match(html, /Results are not ready yet/);
});