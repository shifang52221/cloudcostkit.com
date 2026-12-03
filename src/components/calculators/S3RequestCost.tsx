import React from "react";
import { useBooleanParamState, useNumberParamState, useStringParamState } from "./useNumberParamState";
import { sumRequestRows } from "../../lib/s3-request-model.js";
import { formatCurrency2 } from "../../lib/format";

const units = ["1000", "10000", "1000000"] as const;
function useRow(key: string, count: number, rate: number, enabled: boolean) {
  const [active, setActive] = useBooleanParamState(`S3Requests.${key}.enabled`, enabled);
  const [volume, setVolume] = useNumberParamState(`S3Requests.${key}.count`, count);
  const [price, setPrice] = useNumberParamState(`S3Requests.${key}.rate`, rate);
  const [unit, setUnit] = useStringParamState(`S3Requests.${key}.unit`, "1000", units);
  return { enabled: active, count: volume, rate: price, unit: Number(unit), setActive, setVolume, setPrice, setUnit };
}
export function S3RequestCostCalculator() {
  const get = useRow("get", 50_000_000, .0004, true);
  const put = useRow("put", 5_000_000, .005, true);
  const list = useRow("list", 0, 0, false);
  const head = useRow("head", 0, 0, false);
  const multipart = useRow("multipart", 0, 0, false);
  const other = useRow("other", 0, 0, false);
  const rows = [get, put, list, head, multipart, other];
  const names = ["GET", "PUT", "LIST", "HEAD", "Multipart API calls", "Other request class"];
  const result = sumRequestRows(rows);
  return <div data-s3-request-budget>
    <h2>Monthly request-fee worksheet</h2>
    <p className="muted">GET/PUT defaults are illustrative, not current AWS quotes. Confirm region, storage class and operation-specific pricing in <a href="https://aws.amazon.com/s3/pricing/" target="_blank" rel="noopener noreferrer">official S3 pricing</a>. Rates are entered separately for each enabled row.</p>
    <p className="hint">Enable only applicable rows. Optional rows start at zero: verify their rates before relying on a total. A zero rate means you deliberately model no charge. Multipart is not one upload: count its billed API operations and do not count the same calls again as PUT. For multiple rates within a class, use separate saved scenarios; this is not an automatic S3 billing classifier.</p>
    <div className="grid">
      {rows.map((row, i) => <section className="panel col-6" key={names[i]}>
        <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input type="checkbox" checked={row.enabled} onChange={e => row.setActive(e.target.checked)} />{names[i]}
        </label>
        {row.enabled && <div className="form" style={{ marginTop: 12 }}>
          <div className="field field-6"><label className="label" htmlFor={`s3-count-${i}`}>Monthly {names[i]} count</label>
            <input id={`s3-count-${i}`} type="number" min="0" max="1000000000000000" step="1" value={row.count === -1 ? "" : row.count} onChange={e => row.setVolume(e.target.value === "" ? -1 : Number(e.target.value))} /></div>
          <div className="field field-3"><label className="label" htmlFor={`s3-rate-${i}`}>Rate (USD)</label>
            <input id={`s3-rate-${i}`} type="number" min="0" max="1000000" step="any" value={row.rate === -1 ? "" : row.rate} onChange={e => row.setPrice(e.target.value === "" ? -1 : Number(e.target.value))} /></div>
          <div className="field field-3"><label className="label" htmlFor={`s3-unit-${i}`}>Rate per requests</label>
            <select id={`s3-unit-${i}`} value={String(row.unit)} onChange={e => row.setUnit(e.target.value)}><option value="1000">1,000</option><option value="10000">10,000</option><option value="1000000">1,000,000</option></select></div>
        </div>}
      </section>)}
    </div>
    <section className="panel" style={{ marginTop: 16 }} aria-labelledby="s3-request-total-title">
      <h2 id="s3-request-total-title">Request fees only</h2>
      <div role="status" aria-live="polite">
        {result.error ? <p>{result.error}</p> : <>
          <div className="kpi"><div className="k">Enabled request lines subtotal</div><div className="v" data-s3-request-total>{formatCurrency2(result.total ?? 0)}</div></div>
          <div role="region" aria-label="Request fee breakdown" tabIndex={0} style={{ overflowX: "auto", marginTop: 12 }}>
            <table className="table" data-s3-request-breakdown>
              <thead><tr><th scope="col">Request type</th><th scope="col">Monthly fee</th></tr></thead>
              <tbody>{rows.map((r, i) => <tr key={names[i]}>
                <th scope="row" style={{ fontWeight: 650 }}>{names[i]}</th>
                <td className="num">{r.enabled ? formatCurrency2(result.costs[i] ?? 0) : <span className="muted">Excluded</span>}</td>
              </tr>)}</tbody>
            </table>
          </div>
        </>}
      </div>
      <p className="hint">Excludes stored capacity, data transfer, retrieval bytes, replication, minimum-duration charges, free-tier allowances, discounts and taxes. No storage fee is added here. Toolbar save/share/reset applies to this worksheet. Older ObjectStorageCost scenario keys are not migrated; re-enter request counts and rates once. Do not include confidential values in shared URLs.</p>
    </section>
  </div>;
}