import { writeFile } from "node:fs/promises";

// Explicit manual refresh: a failed/ambiguous response never overwrites the snapshot.
const url = new URL("https://prices.azure.com/api/retail/prices");
url.searchParams.set("currencyCode", "'USD'");
url.searchParams.set("$filter", "armRegionName eq 'eastus' and serviceName eq 'Container Registry'");
const items = [];
let next = url.href;
while (next) {
  const parsed = new URL(next);
  if (parsed.origin !== url.origin) throw new Error("Unexpected pagination origin");
  const response = await fetch(next, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Retail API HTTP ${response.status}`);
  const page = await response.json();
  if (!Array.isArray(page.Items)) throw new Error("Missing price records");
  items.push(...page.Items);
  next = page.NextPageLink;
}
const tiers = ["Basic", "Standard", "Premium"].map((name, index) => {
  const matches = items.filter(x => x.skuName === name && x.meterName === `${name} Registry Unit`
    && x.currencyCode === "USD" && x.armRegionName === "eastus" && x.type === "Consumption"
    && x.unitOfMeasure === "1/Day" && x.tierMinimumUnits === 0);
  if (matches.length !== 1 || !Number.isFinite(matches[0].retailPrice) || matches[0].retailPrice <= 0) {
    throw new Error(`Ambiguous or invalid ${name} base price`);
  }
  const x = matches[0];
  return { name, includedGiB: [10, 100, 500][index], dailyUsd: x.retailPrice,
    meterId: x.meterId, meterName: x.meterName, productName: x.productName,
    skuId: x.skuId, unit: x.unitOfMeasure, priceType: x.type, effectiveStartDate: x.effectiveStartDate };
});
const snapshot = { retrievedAt: new Date().toISOString(), region: "eastus", currency: "USD",
  sourceUrl: url.href, featuresSource: "https://learn.microsoft.com/azure/container-registry/container-registry-skus",
  scope: "Base registry units only; included capacity/features must be checked against SKU documentation.", tiers };
await writeFile(new URL("../src/lib/acr-base-prices.json", import.meta.url), JSON.stringify(snapshot, null, 2) + "\n");
console.log("Validated and saved East US / USD base rates:", tiers.map(x => `${x.name}: ${x.dailyUsd}/day`).join(", "));