# Independent task validation: test cards and evidence

## Purpose and protocol

Validate whether actual cloud-budget users can complete supported tasks and explain the result. Developer browser tests are not independent user evidence. Do not recruit only people who built the pages, coach them through inputs, invent testimonials or treat this as a Google-mandated test. No production changes or AdSense submission follow automatically.

Use a fresh browser profile or reset each worksheet. Give only the task card, not the answer key. Invite the participant to think aloud, allow their normal workflow and note requests for help. Stop if they would need to disclose private billing information: these tasks use fictional inputs. Record time as an observation, not a rigid success threshold. Capture consent before screen recording; anonymous written notes are enough. A few people can reveal usability failures but do not establish market size or profit potential.

## Card A — Storage and download budget

Open https://cloudcostkit.com/calculators/storage-pricing-calculator/

Your workload averages 2,000 decimal GB stored. Example rates are $0.02 per GB-month, $0.001 per 1,000 GETs and $0.005 per 1,000 PUTs. There are 1,000,000 GETs and 100,000 PUTs monthly. Downloads incur 300 billed GB/month at a flat $0.08/GB. Find the included monthly cost. Then determine the effect if only billed downloads double, assuming requests do not change. Keep a record a colleague can reopen, and explain what is NOT included.

Observer key: storage $40, GET $1, PUT $0.50, subtotal without downloads $41.50; enabled egress $24; combined $65.50; double downloads $89.50, +$24. User must enable egress and distinguish excluded from free. Excludes retrieval, replication, other operations, taxes/allowances etc. Share must restore supported values; no confidential data. A number alone without correct scope explanation is partial, not full completion.

## Card B — Stable logging budget

Open https://cloudcostkit.com/calculators/log-cost-calculator/

A stable workload produces 20 billed GB/day. Use 30 billing days, 14 retention days, $0.40/GB ingestion and $0.02/GB-month storage. Assume the complete retention window already exists and storage uses the same billed volume basis. First exclude scan/search. Then add 40 GB scanned/day at $0.005/GB. Explain whether the result is suitable for a new system's first month or a two-day incident spike. Save/reopen the supported scenario.

Observer key: ingestion $240, storage $5.60, combined $245.60; scan $6, combined $251.60. Scan excluded is not scan free. The model is steady state, not first-month ramp-up or a short-spike simulation, and omits other bill surfaces. Verify one daily-volume input affects both ingestion and storage.

## Card C — ACR feature and base-price decision

Open https://cloudcostkit.com/guides/azure-container-registry-pricing/

Using the displayed dated East US/USD snapshot, estimate 31 days of base registry fees for a workload requiring Private Link. Geo-replication is not required. Which displayed tiers fail this declared feature need? Does the surviving amount represent the entire deployment bill? Keep the comparison including its source and exclusions. If you are unsure about a feature, use Not sure and explain what the tool can conclude.

Observer key for the saved 2026-11-29 snapshot: Basic/Standard excluded for Private Link; Premium 1.6666 x 31 = $51.6646 => $51.66 base only. Does not include endpoints, replicas, storage overage, networking/builds/taxes etc. This is eligibility for two feature questions, not a performance sizing recommendation. Recheck snapshot if later refreshed. Unknown is not No. Automatic copy may be denied; prepared manual text should preserve the provenance and caveats. Inputs are memory-only and not URL-restored on this guide.

## Record template

For each task: anonymous participant label, relevant role, device/browser, start/end, result entered/reported, scope explanation, independent completion/partial/failed, first confusion, assistance requested, external tool used, record/reopen result, and what they would ordinarily use instead. Separate observed behavior from participant preference and observer interpretation. Do not turn a couple of successes into a success-rate claim.

## Decision rules

- Wrong amount, missing selected fee, misunderstood exclusions or unrecoverable scenario: fix the specific blocker before expanding.
- Correct result but unnecessary repeated steps: simplify the identified step, not rewrite all pages.
- Correct task with no reason to prefer it over an existing workflow: reconsider unique value; do not compensate by adding generic prose.
- Correct task and a concrete use in the participant's work: preserve the workflow, then evaluate acquisition separately.
- These tasks do not certify the rest of the archive. Inventory consolidation still requires task overlap, current references and scenario compatibility evidence. AdSense approval and realized RPM remain separate business gates.

## Developer checks

Browser automation with non-default inputs is a separate record. Do not fill this document with invented participant feedback. Capture results only after the browser script actually finishes; timeout is unverified, not pass.