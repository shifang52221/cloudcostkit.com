import React, { useState } from "react";
import snapshot from "../../lib/acr-base-prices.json";
import { compareAcrBase } from "../../lib/acr-base-model.js";
import { formatCurrency2 } from "../../lib/format";

type AcrOption = { name: string; baseUsd: number; eligibility: string };

export function AcrBaseComparison() {
  const [days, setDays] = useState("30");
  const [privateLink, setPrivateLink] = useState("unknown");
  const [replication, setReplication] = useState("unknown");
  const result = compareAcrBase(snapshot.tiers, days.trim() ? Number(days) : NaN, privateLink, replication);
  const [copyStatus, setCopyStatus] = useState("");
  const [manualCopy, setManualCopy] = useState("");
  async function copyComparison() {
    const text = ["ACR base-fee comparison — East US / USD", `Snapshot: ${snapshot.retrievedAt}`,
      `Days: ${days}; Private Link: ${privateLink}; geo-replication: ${replication}`,
      ...result.options.map((t: AcrOption) => `${t.name}: ${formatCurrency2(t.baseUsd)} base fee; ${t.eligibility}`),
      "Not a total bill. Excludes excess storage, replica charges, networking, builds, private endpoint charges, taxes and discounts.",
      `Source: ${snapshot.sourceUrl}`].join("\n");
    try { await navigator.clipboard.writeText(text); setManualCopy(""); setCopyStatus("Comparison copied, including assumptions and exclusions."); }
    catch { setManualCopy(text); setCopyStatus("Automatic copy is unavailable. Select the prepared text below and copy it manually."); }
  }
  return <section aria-labelledby="acr-compare-title" className="panel" style={{ marginTop: 18 }}>
    <h2 id="acr-compare-title">Compare base fees and feature eligibility</h2>
    <p className="muted">Choose only the features you know you need. These prices cover one registry's base fee in East US, not a complete deployment quote.</p>
    <p className="hint">Private Link provides private endpoint access. Geo-replication places replicas in additional regions. Both require Premium; choosing No only rules out those requirements, not other reasons to use Premium.</p>
    <div className="form">
      <div className="field field-2">
        <label className="label" htmlFor="acr-days">Billing days</label>
        <input id="acr-days" type="number" min="1" max="366" step="1" value={days} onChange={e => { setDays(e.target.value); setCopyStatus(""); setManualCopy(""); }} aria-describedby="acr-result-status" aria-invalid={!!result.error} />
      </div>
      <div className="field field-2">
        <label className="label" htmlFor="acr-private">Need Private Link?</label>
        <select id="acr-private" value={privateLink} onChange={e => { setPrivateLink(e.target.value); setCopyStatus(""); setManualCopy(""); }}>
          <option value="unknown">Not sure</option><option value="no">No</option><option value="yes">Yes</option>
        </select>
      </div>
      <div className="field field-2">
        <label className="label" htmlFor="acr-replicate">Need geo-replication?</label>
        <select id="acr-replicate" value={replication} onChange={e => { setReplication(e.target.value); setCopyStatus(""); setManualCopy(""); }}>
          <option value="unknown">Not sure</option><option value="no">No</option><option value="yes">Yes</option>
        </select>
      </div>
    </div>
    <p id="acr-result-status" role="status" aria-live="polite">
      {result.error || (result.premiumRequired
        ? "A required feature needs Premium. More capacity in Basic or Standard does not unlock that feature."
        : result.unresolved ? "Feature requirements are unresolved: compare base fees, but do not select a tier on price alone."
        : "All three tiers pass these two feature checks. Confirm throughput, storage limits and other requirements before choosing.")}
    </p>
    {!result.error && <>
      {replication === "yes" && <p className="muted">Additional replicas have separate charges. The Premium amount below does not include them or related storage/network costs.</p>}
      <div role="region" aria-label="ACR base fee comparison" tabIndex={0} style={{ overflowX: "auto" }}>
        <table className="table"><thead><tr><th>Tier</th><th>Base fee for {days} days</th><th>Feature check</th></tr></thead>
          <tbody>{result.options.map((t: AcrOption) => <tr key={t.name}><td>{t.name}</td><td>{formatCurrency2(t.baseUsd)}</td>
            <td>{t.eligibility === "excluded" ? "Does not meet required feature" : t.eligibility === "unconfirmed" ? "Needs clarification" : "Potential option — verify other requirements"}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="muted">Excluded from every amount: excess storage, replicas, network transfer, builds, private endpoint charges, taxes and negotiated discounts. Storage allowances are shown in the reference table above; this tool does not calculate overage.</p>
      <div className="btn-row" style={{ marginTop: 12 }}>
        <button className="btn" type="button" onClick={copyComparison}>Copy comparison</button>
        <button className="btn" type="button" onClick={() => { setDays("30"); setPrivateLink("unknown"); setReplication("unknown"); setCopyStatus(""); setManualCopy(""); }}>Reset comparison</button>
      </div>
    </>}
    <p role="status" aria-live="polite" className="hint">{copyStatus}</p>
    {manualCopy && <div><label className="label" htmlFor="acr-manual-copy">Comparison text (select to copy)</label><textarea id="acr-manual-copy" readOnly rows={8} value={manualCopy} onFocus={e => e.currentTarget.select()} /></div>}
    <p className="hint">Inputs stay in this page's memory, not in its URL or saved scenarios. Copy the comparison before leaving if you need a record. This is a dated snapshot, not live pricing.</p>
  </section>;
}