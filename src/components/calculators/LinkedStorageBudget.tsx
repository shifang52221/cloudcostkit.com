import React from "react";
import { BudgetReady } from "./BudgetReady";
import { useBooleanParamState, useNumberParamState } from "./useNumberParamState";
import { estimateObjectStorageCost } from "../../lib/calc/storage";
import { formatCurrency2, formatNumber } from "../../lib/format";

export function LinkedStorageBudget() {
  // Preserve the flat storage/request/egress keys used by this page before linkage.
  const [stored, setStored] = useNumberParamState("ObjectStorageCost.averageStoredGb", 5000);
  const [storageRate, setStorageRate] = useNumberParamState("ObjectStorageCost.storagePricePerGbMonthUsd", .023);
  const [gets, setGets] = useNumberParamState("ObjectStorageCost.getRequestsPerMonth", 5e6);
  const [puts, setPuts] = useNumberParamState("ObjectStorageCost.putRequestsPerMonth", 5e5);
  const [getRate, setGetRate] = useNumberParamState("ObjectStorageCost.getPricePer1kUsd", .0004);
  const [putRate, setPutRate] = useNumberParamState("ObjectStorageCost.putPricePer1kUsd", .005);
  const [includeEgress, setIncludeEgress] = useBooleanParamState("LinkedStorage.includeEgress", false);
  const [egress, setEgress] = useNumberParamState("DataEgressCost.gbPerMonth", 500);
  const [egressRate, setEgressRate] = useNumberParamState("DataEgressCost.pricePerGbUsd", .09);
  const fields = [
    { id: "storage-volume", label: "Average stored data (decimal GB)", value: stored, set: setStored, max: 1e12 },
    { id: "storage-rate", label: "Storage rate ($/GB-month)", value: storageRate, set: setStorageRate, max: 1e6 },
    { id: "storage-get", label: "Monthly GET requests", value: gets, set: setGets, max: 1e15, whole: true },
    { id: "storage-get-rate", label: "GET rate ($/1,000)", value: getRate, set: setGetRate, max: 1e3 },
    { id: "storage-put", label: "Monthly PUT requests", value: puts, set: setPuts, max: 1e15, whole: true },
    { id: "storage-put-rate", label: "PUT rate ($/1,000)", value: putRate, set: setPutRate, max: 1e3 },
    ...(includeEgress ? [
      { id: "storage-egress", label: "Monthly billed egress (decimal GB)", value: egress, set: setEgress, max: 1e12 },
      { id: "storage-egress-rate", label: "Flat egress rate ($/GB)", value: egressRate, set: setEgressRate, max: 1e6 },
    ] : []),
  ];
  const invalid = fields.some(f => !Number.isFinite(f.value) || f.value < 0 || f.value > f.max || ("whole" in f && f.whole && !Number.isInteger(f.value)));
  const result = estimateObjectStorageCost({ averageStoredGb: stored, storagePricePerGbMonthUsd: storageRate,
    getRequestsPerMonth: gets, putRequestsPerMonth: puts, getPricePer1kUsd: getRate, putPricePer1kUsd: putRate });
  const egressCost = egress * egressRate;
  const lines = [
    ["Storage", `${formatNumber(stored, 2)} GB × $${storageRate}/GB-month`, formatCurrency2(result.storageCostUsd)],
    ["GET requests", `${formatNumber(gets)} / 1,000 × $${getRate}`, formatCurrency2(result.getCostUsd)],
    ["PUT requests", `${formatNumber(puts)} / 1,000 × $${putRate}`, formatCurrency2(result.putCostUsd)],
    ["Egress", includeEgress ? `${formatNumber(egress, 2)} GB × $${egressRate}/GB` : "Not included in this estimate", includeEgress ? formatCurrency2(egressCost) : "Excluded"],
  ];
  return <BudgetReady><div className="calc-grid" data-linked-storage>
    <section className="panel" aria-labelledby="storage-input-title">
      <h2 id="storage-input-title">One storage workload</h2>
      <p className="muted">Rates are illustrative, not current provider quotes. Use average stored GB, monthly request counts, and matching rates. Decimal units: 1 TB = 1,000 GB; 1 GiB = 1.073741824 GB. Convert both usage and its rate consistently.</p>
      <div className="form">{fields.map(f => <div className="field field-3" key={f.id}>
        <label className="label" htmlFor={f.id}>{f.label}</label>
        <input id={f.id} type="number" min="0" max={f.max} step={"whole" in f && f.whole ? 1 : "any"}
          value={f.value === -1 ? "" : f.value} onChange={e => f.set(e.target.value === "" ? -1 : Number(e.target.value))}
          aria-invalid={f.value < 0 || f.value > f.max} aria-describedby="storage-validation" />
      </div>)}</div>
      <label className="muted" style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 16 }}>
        <input type="checkbox" checked={includeEgress} onChange={e => setIncludeEgress(e.target.checked)} />Include flat-rate egress
      </label>
      <p className="hint">Excluded egress is not assumed free. Use billable GB after verifying allowances yourself. Tiered or multiple transfer paths need the dedicated egress tool. More downloads may also increase GETs; this model does not infer them.</p>
    </section>
    <section className="panel" aria-labelledby="storage-result-title">
      <h2 id="storage-result-title">Combined modeled monthly cost</h2>
      <div id="storage-validation" role="status" aria-live="polite">
        {invalid ? <p>Complete enabled inputs with non-negative values within their limits. Request counts must be whole numbers. No estimate is shown until corrected.</p> : <>
          <div className="kpi"><div className="k">Storage + requests{includeEgress ? " + egress" : " (egress excluded)"}</div><div className="v" data-storage-total>{formatCurrency2(result.totalMonthlyUsd + (includeEgress ? egressCost : 0))}</div></div>
          <div role="region" aria-label="Storage budget breakdown" tabIndex={0} style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="table" data-storage-breakdown><thead><tr><th scope="col">Cost line / calculation</th><th scope="col">Monthly fee</th></tr></thead>
              <tbody>{lines.map(([name, calculation, fee]) => <tr key={name}><th scope="row">{name}<br /><span className="hint">{calculation}</span></th><td className="num">{fee}</td></tr>)}</tbody>
            </table>
          </div>
          {includeEgress && <p className="hint">If only billed downloads double at the same flat rate, modeled cost becomes {formatCurrency2(result.totalMonthlyUsd + egressCost * 2)}, an increase of {formatCurrency2(egressCost)}. Storage and request counts stay unchanged in this comparison.</p>}
        </>}
      </div>
      <p className="muted">One storage class and region with your effective rates. Excludes retrieval, lifecycle transitions, replication, other request classes, minimum charges, taxes and discounts. No provider allowances or live rates are automatically applied.</p>
      <p className="hint">Flat-rate legacy inputs are retained. Old peak, growth helper and tiered-egress scenarios are not automatically reproduced; verify and resave them. Enable egress explicitly even when an old URL contains its volume. Toolbar save/share/reset works with this workload; do not share confidential inputs.</p>
    </section>
  </div></BudgetReady>;
}