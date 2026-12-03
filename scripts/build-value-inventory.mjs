import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsv, routePath, inspectPage } from "./lib/value-inventory.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const pagesDir = path.join(root, "src", "pages");
async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.name.endsWith(".astro")) files.push(full);
  }
  return files;
}
const exportDir = process.argv[2];
let evidence = null;
const metrics = new Map();
if (exportDir) {
  const filters = parseCsv(await readFile(path.join(exportDir, "过滤器.csv"), "utf8"));
  const daily = parseCsv(await readFile(path.join(exportDir, "图表.csv"), "utf8"));
  evidence = { directory: path.resolve(exportDir), filters: filters.slice(1), firstDay: daily[1]?.[0], lastDay: daily.at(-1)?.[0],
    limitation: "Missing rows do not establish zero traffic. A filtered single-page export is not site-wide evidence." };
  const rows = parseCsv(await readFile(path.join(exportDir, "网页.csv"), "utf8"));
  for (const [url, clicks, impressions] of rows.slice(1)) {
    const route = routePath(url), prev = metrics.get(route) || { clicks: 0, impressions: 0 };
    metrics.set(route, { clicks: prev.clicks + Number(clicks), impressions: prev.impressions + Number(impressions) });
  }
}
const pages = [];
for (const file of (await walk(pagesDir)).sort()) {
  const record = inspectPage(await readFile(file, "utf8"), path.relative(pagesDir, file));
  record.searchEvidence = metrics.get(record.route) || null;
  pages.push(record);
}
const componentGroups = {};
for (const page of pages) for (const component of page.components) (componentGroups[component] ||= []).push(page.route);
const summary = { sourcePages: pages.length, byRole: {}, matchedSearchPaths: pages.filter(p => p.searchEvidence).length };
for (const page of pages) summary.byRole[page.role] = (summary.byRole[page.role] || 0) + 1;
const out = { generatedAt: new Date().toISOString(), method: "Source signals only; no automated low-value verdict or Google review inference.",
  evidence, summary, sharedComponentCandidates: Object.entries(componentGroups).filter(([, routes]) => routes.length > 1), pages };
const destination = path.join(root, "reports", "value-inventory.json");
await mkdir(path.dirname(destination), { recursive: true });
await writeFile(destination, JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify({ destination, ...summary, evidence }, null, 2));