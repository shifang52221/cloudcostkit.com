/** Byte-based planning approximation, not a conversion from request hit ratio. */
export function estimateOriginGb(edgeGb, byteHitRatePct, overheadPct) {
  const bounded = (value, max) => Math.min(max, Math.max(0, Number.isFinite(value) ? value : 0));
  return bounded(edgeGb, 1e12) * (1 - bounded(byteHitRatePct, 100) / 100) * (1 + bounded(overheadPct, 200) / 100);
}