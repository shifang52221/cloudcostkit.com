import React from "react";
import { BudgetReady } from "./BudgetReady";
import { useBooleanParamState, useNumberParamState } from "./useNumberParamState";
import { estimateLogCost } from "../../lib/calc/logs";
import { estimateLogScanCost } from "../../lib/calc/logScan";
import { formatCurrency2, formatNumber } from "../../lib/format";

export function LinkedLogBudget() {
  const [volume, setVolume] = useNumberParamState("LinkedLogBudget.gbPerDay", 50);
  const [days, setDays] = useNumberParamState("LinkedLogBudget.days", 30);
  const [retention, setRetention] = useNumberParamState("LinkedLogBudget.retention", 30);
  const [ingestRate, setIngestRate] = useNumberParamState("LinkedLogBudget.ingestRate", 0.5);
  const [storageRate, setStorageRate] = useNumberParamState("LinkedLogBudget.storageRate", 0.03);
  const [includeScan, setIncludeScan] = useBooleanParamState("LinkedLogBudget.includeScan", false);
  const [scanVolume, setScanVolume] = useNumberParamState("LinkedLogBudget.scanGbPerDay", 100);
  const [scanRate, setScanRate] = useNumberParamState("LinkedLogBudget.scanRate", 0.005);
  const fields = [
    { id: "log-volume", label: "Billed ingestion (GB/day)", value: volume, set: setVolume, max: 1e12 },
    { id: "log-days", label: "Billing days", value: days, set: setDays, min: 1, max: 31 },
    { id: "log-retention", label: "Retention days", value: retention, set: setRetention, max: 3650 },
    { id: "log-ingest-rate", label: "Ingestion rate ($/GB)", value: ingestRate, set: setIngestRate, max: 1e6 },
    { id: "log-storage-rate", label: "Storage rate ($/GB-month)", value: storageRate, set: setStorageRate, max: 1e6 },
    ...(includeScan ? [
      { id: "log-scan-volume", label: "Scan volume (GB/day)", value: scanVolume, set: setScanVolume, max: 1e12 },
      { id: "log-scan-rate", label: "Scan rate ($/GB)", value: scanRate, set: setScanRate, max: 1e6 },
    ] : []),
  ];
  const invalid = fields.some(f => !Number.isFinite(f.value) || f.value < (f.min ?? 0) || f.value > f.max)
    || !Number.isInteger(days) || !Number.isInteger(retention);
  const log = estimateLogCost({ gbPerDayIngest: volume, retentionDays: retention,
    ingestPricePerGbUsd: ingestRate, storagePricePerGbMonthUsd: storageRate, daysPerMonth: days });
  const scan = estimateLogScanCost({ gbScannedPerDay: scanVolume, pricePerGbUsd: scanRate, daysPerMonth: days });
  const total = log.totalMonthlyUsd + (includeScan ? scan.monthlyCostUsd : 0);
  return <BudgetReady><div className="calc-grid" data-linked-log-budget>
    <section className="panel" aria-labelledby="log-inputs-title">
      <h2 id="log-inputs-title">One workload, three cost lines</h2>
      <p className="muted">Illustrative rates, not provider quotes. Enter the billed daily volume once: ingestion and retained storage update together. Keep usage and rates in matching units; convert GiB billing first.</p>
      <div className="form">
        {fields.map(f => <div className="field field-3" key={f.id}>
          <label className="label" htmlFor={f.id}>{f.label}</label>
          <input id={f.id} type="number" min={f.min ?? 0} max={f.max} step={f.id === "log-days" || f.id === "log-retention" ? 1 : "any"}
            value={f.value === -1 ? "" : f.value} onChange={e => f.set(e.target.value === "" ? -1 : Number(e.target.value))}
            aria-invalid={f.value < (f.min ?? 0) || f.value > f.max} />
        </div>)}
      </div>
      <label className="muted" style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 16 }}>
        <input type="checkbox" checked={includeScan} onChange={e => setIncludeScan(e.target.checked)} />Include separately billed scan/search charges
      </label>
      <p className="hint">If queries or storage are bundled, use zero for that applicable rate rather than charging twice. Scan volume is independent: repeated queries can scan the same data many times.</p>
    </section>
    <section className="panel" aria-labelledby="log-result-title">
      <h2 id="log-result-title">Combined modeled monthly cost</h2>
      <div role="status" aria-live="polite">
        {invalid ? <p>Enter non-negative values within the input limits. Billing days must be a whole number from 1 to 31; retention must be a whole number from 0 to 3,650. No budget is shown until corrected.</p> : <>
          <div className="kpi"><div className="k">Ingestion + steady-state storage{includeScan ? " + scan" : " (scan excluded)"}</div><div className="v" data-log-total>{formatCurrency2(total)}</div></div>
          <div role="region" aria-label="Logging cost breakdown" tabIndex={0} style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="table" data-log-breakdown>
              <thead><tr><th scope="col">Cost line / calculation</th><th scope="col">Monthly fee</th></tr></thead>
              <tbody>
                <tr><th scope="row">Ingestion<br /><span className="hint">{formatNumber(log.monthlyIngestGb)} GB × ${ingestRate}/GB</span></th><td className="num" data-log-ingest>{formatCurrency2(log.ingestCostUsd)}</td></tr>
                <tr><th scope="row">Retained storage<br /><span className="hint">{formatNumber(log.storedGbSteadyState)} GB × ${storageRate}/GB-month</span></th><td className="num" data-log-storage>{formatCurrency2(log.storageCostUsd)}</td></tr>
                <tr><th scope="row">Scan/search{includeScan && <><br /><span className="hint">{formatNumber(scan.monthlyGbScanned)} GB × ${scanRate}/GB</span></>}</th><td className="num">{includeScan ? formatCurrency2(scan.monthlyCostUsd) : <span className="muted">Excluded, not assumed free</span>}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="hint">At unchanged volume and rate, 7 fewer retention days would reduce steady-state storage by {formatCurrency2(volume * Math.min(7, retention) * storageRate)}/month. This is arithmetic, not a recommendation to shorten required retention.</p>
        </>}
      </div>
      <p className="muted">Storage assumes a full retention window already exists at constant daily volume. This is not a first-month ramp-up or a short incident-spike model. One billed GB/day basis is used for ingestion and storage; use the dedicated tools if compression or separate stored-size billing changes that basis.</p>
      <p className="hint">Excluded: allowances, tier pricing, indexing, retrieval, archive, egress, commitments, taxes and other services. Rates are user-provided. Toolbar save/share/reset applies to this linked workload; shared URLs can expose inputs, so do not enter confidential billing data.</p>
    </section>
  </div></BudgetReady>;
}