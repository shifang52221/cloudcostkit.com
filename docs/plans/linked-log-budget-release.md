# Linked logging budget release

## Problem and bounded solution

The existing total-cost page mounted three independent calculators. It required repeated entry of the same daily volume and manual summation. Replace those islands with one linked workload on the same URL; retain the specialist ingestion/retention/tiered/scan URLs as separate utilities. Do not claim one page improvement establishes site-wide AdSense eligibility.

## Calculation contract

Ingestion = daily billed volume x billing days x ingestion rate. Retained storage = daily billed volume x retention days x monthly storage rate, using the existing production formulas. Optional independent scan = daily scanned volume x billing days x scan rate. Total automatically includes only selected lines. Unselected scan is excluded, not declared free. All values must use matching volume/rate units.

Default illustrative case: 50 GB/day, 30 billing days, 30 retention days, $0.50 ingestion/GB and $0.03 storage/GB-month => $750 + $45 = $795. Selecting 100 scanned GB/day at $0.005 adds $15 => $810. Changing daily ingestion to 100 updates both ingestion and storage => $1,605 with scans unchanged. Examples are not provider quotes.

This is steady state, not first-month ramp-up, partial-month storage proration or a temporary incident simulation. It assumes ingestion and retained storage share the billed-volume basis; separate compression/archival bases need specialist tools. Allowances, indexing, archive, retrieval, egress, taxes and commitments are not applied. Shorter-retention arithmetic is not advice to remove required audit records.

## State and compatibility

New linked inputs use the `LinkedLogBudget` namespace and the shared hydration-safe hooks/toolbar. URL, refresh, storage and reset behavior tested. Legacy URLs that supplied separate calculators' parameters are not automatically migrated into one workload: the old independent volumes can conflict. Route unchanged; legacy specialist routes remain. No claim of old saved-scenario numeric equivalence. Invalid/blank fields suppress totals rather than silently show a clamped bill; blank uses an invalid sentinel in the existing numeric-state hook. No new analytics events added.

The retained-storage specialist also corrects its auxiliary decimal GB/TB hint (1,000 GB = 1 TB). Formula dollars unaffected by that hint-only correction.

## Validation

351 tests pass including production formula checks and structural single-island checks. Chrome functional sessions at 1366/390/320px confirmed included-scan totals, linked-volume update, blank suppression, reload persistence, reset, no document overflow and no captured runtime exceptions. These are developer tests, not independent user research. Type/build and deployment confirmations are separate release gates; do not infer ranking changes or review approval from these tests.