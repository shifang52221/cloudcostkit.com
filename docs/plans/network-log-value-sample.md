# Network/log guide sample review

## Scope

Read-only source review against production baseline b7898b4. Inspected CDN guide, egress guide, log-retention guide and relevant CDN origin formula/UI. No source-rate certification, live deployment changes, URL/index changes or AdSense submission. This extends representative review, not completion of all 196 guides. Independent user feedback remains absent.

## Findings

### CDN guide: routing repeats more than the answer develops

The first 145 source lines contain repeated bill-surface, guide-versus-calculator and cluster-routing sections. Phrases such as First-screen triage and pages looking low-trust describe presentation/governance rather than the visitor's cost problem. Correct bandwidth/request/origin distinctions exist, but more routing paragraphs do not add proportional decision value.

Recommended bounded revision: replace repeated routing with one concrete invented-but-labelled workload and a complete fee reconciliation, including a zero-priced/exempt origin path and counterexample where request fees dominate. Keep an optional small route chooser after the answer. Do not copy current provider rates without conditions; do not claim a scenario is a real customer's bill. Preserve useful narrow measurement explanations until task overlap is assessed.

### CDN model: request hit rate is not necessarily byte hit rate

CdnCostPlanner computes origin GB as delivered GB x (1-hit-rate) x (1+overhead). UI labels the input Cache hit rate, without specifying byte basis. Request-hit ratio can differ substantially from byte-hit ratio when object sizes differ. This is an input-contract defect to fix/test, not proof the multiplication is wrong under a byte-based assumption. Range requests, compression, refill and measured origin bytes further limit the estimate. Default overhead is a planning assumption, not evidence. Prioritize precise input definition and counterexample over a new calculator.

### Egress guide: diagnosis intent is useful, current execution is indirect

Repeated boundary/triage/guide-first sections send readers elsewhere before a concrete billing classification. Current formula sums path GB x rate; it does not alone determine billable paths, exemptions, allowances or endpoint charges. Proposed useful increment: a compact row template with source/destination, service, billed usage type, billed quantity/unit, rate source and included/exempt/unknown status; one worked hypothetical reconciliation. Unknown is not zero. Verify actual AWS path rules before any specific exemption claim. Do not recreate a broad pricing API.

### Log retention guide: preserve distinct teaching role

Clearly explains steady-state retained GB = daily GB x retention days and gives a numerical volume example. This can justify an explanation page paired with a calculator; overlap in topic alone does not justify removal. Improvements: distinguish retained GB from billed GB-month over a period, label hot/cold day ranges as illustrative rather than universal/compliance advice, and connect one actual rate/volume example to the linked log model. A first-month ramp example must state sampling/proration assumptions rather than promise exact provider billing. Do not add yet another generic checklist.

## Work priority and gates

CDN implementation checkpoint: byte-based baseline and peak labels/hints now explicit; saved percentage keys remain unchanged and visible guidance requires rechecking old scenario semantics. Origin byte formula extracted for direct tests without changing finite-input arithmetic. Guide replaces two routing sections with a fictional $688 reconciliation, request-heavy $1,588 counterexample, verified-exempt zero-origin-rate condition, and 90%-request/9%-byte hit contrast. No real-customer or provider-rate claim. 364 tests pass, type check 538 files zero errors/warnings and six hints, final build passed. Chrome 1366/390/320px on guide/calculator checked restored custom inputs yielding $688, actual controls, example rendering and no runtime exceptions/document overflow. An original four-column result table overflowed by 24px at 320px; independent scroll containment fixed and rechecked. Developer checks are not independent user validation; approval remains unproven. Egress/log recommendations below remain unimplemented.

1. Fix/test CDN byte-versus-request hit-rate contract; preserve parameter keys, no invented price quote. Verify baseline/peak labels, source guide and all shared consumers.
2. Rewrite CDN guide routing repetition into a single reproducible decision example, not append more prose. Test factual counterexamples and links.
3. Improve one egress billing classification example only with official-source verification; no blanket path-charge claims.
4. Keep log-retention guide and mark its unit/time and policy limits; no forced merge.

Do not reapply merely because these samples pass. Reconcile the current ledger, remaining claim/source gaps, independent supported-task observations and inventory decisions before a review recommendation. No positive user testimony or approval odds can be fabricated from developer inspection.

## Relationship to revenue

Search export to December 1 includes CDN calculator 0/2,180 impressions and guide 0/976; it does not establish which queries belong to either or quantify AI-overview losses. The sample identifies specific expectation/utility risks, not Google's rejection algorithm. Preserve low-cost assets but stop generic page expansion. Earnings/RPM remain unobserved while unapproved.