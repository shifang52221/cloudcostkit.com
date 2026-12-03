/** Validate explicit request rows before summing; do not silently turn unknown fees into zero. */
export function sumRequestRows(rows) {
  let total = 0;
  const costs = [];
  for (const row of rows) {
    if (!row.enabled) { costs.push(null); continue; }
    if (!Number.isFinite(row.count) || row.count < 0 || !Number.isInteger(row.count) || row.count > 1e15
      || !Number.isFinite(row.rate) || row.rate < 0 || row.rate > 1e6 || ![1000, 10000, 1000000].includes(row.unit)) {
      return { error: "Enabled rows need a whole monthly request count from 0 to 1e15, a non-negative rate up to 1e6, and a supported rate unit.", total: null, costs: [] };
    }
    const cost = row.count / row.unit * row.rate;
    costs.push(cost); total += cost;
  }
  return { error: null, total, costs };
}