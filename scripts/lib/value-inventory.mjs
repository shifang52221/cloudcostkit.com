export function parseCsv(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  text = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') { if (quoted && text[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted; }
    else if (!quoted && (c === ',' || c === '\n')) {
      row.push(cell.replace(/\r$/, "")); cell = "";
      if (c === '\n') { if (row.some(Boolean)) rows.push(row); row = []; }
    } else cell += c;
  }
  if (quoted) throw new Error("Unclosed CSV quoted field");
  if (cell || row.length) { row.push(cell.replace(/\r$/, "")); rows.push(row); }
  return rows;
}

export function routePath(value) {
  const path = new URL(value, "https://cloudcostkit.com").pathname;
  return path === "/" ? path : path.replace(/\/+$/, "") + "/";
}

export function inspectPage(source, relativeFile) {
  const canonical = source.match(/canonicalPath\s*=\s*["']([^"']+)["']/)?.[1];
  const fallback = "/" + relativeFile.replaceAll("\\", "/").replace(/index\.astro$/, "").replace(/\.astro$/, "/");
  const route = routePath(canonical || fallback);
  const role = /<CalculatorLayout\b/.test(source) ? "calculator" : /<GuideLayout\b/.test(source) ? "guide" : "directory_or_info";
  const components = [...source.matchAll(/from\s+["'][^"']*components\/calculators\/([^"']+)["']/g)].map(m => m[1]).sort();
  const title = source.match(/const title\s*=\s*"([^"]+)"/)?.[1] || "dynamic title; inspect rendered page";
  return { route, relativeFile, title, role,
    taskStatus: "not manually assessed", disposition: "hold pending task review",
    components, explicitNoindex: /robots=["'][^"']*noindex/.test(source),
    directExternalUrls: [...new Set([...source.matchAll(/https?:\/\/[^\s"'<>}]+/g)].map(m => m[0]))],
    headings: [...source.matchAll(/<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/g)].map(m => m[1].replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim()),
    risks: role === "guide" && !/https?:\/\//.test(source) ? ["no literal external URL in page source; inspect claim-specific evidence"] : [],
  };
}