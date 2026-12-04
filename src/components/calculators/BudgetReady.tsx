import React, { useEffect, useState } from "react";

/** SSR and the first client render stay identical; nested restore effects finish before showing results. */
export function BudgetReady({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="budget-ready" data-budget-ready={ready ? "true" : "false"} aria-busy={!ready}>
    {!ready && <p role="status" className="muted">Loading calculator and restoring inputs. Results are not ready yet. If this message remains, check JavaScript or reload the page.</p>}
    <fieldset disabled={!ready} className="budget-ready__fields">
      <legend className="budget-ready__legend">Budget worksheet</legend>
      {children}
    </fieldset>
  </div>;
}