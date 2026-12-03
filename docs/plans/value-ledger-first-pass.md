# Site value ledger: evidence-first pass

## Scope and status

## Status update — 2026-12-03

Whole-site evidence gate now received: see `search-evidence-2026-12-03.md`. Export covers November 4–December 1 and matches 173 source paths; December 3 releases are outside its observation window. The earlier ACR-only import limitation below is historical, not the current evidence available. New priority is read-only storage-replication intent/value review plus independent testing of existing flagships, not automatic new features or resubmission.

The original findings below are retained as historical evidence, not current defects in every case. Current production baseline: a4adca5. Earlier technical closeout recommendations preceded another low-value rejection; they are superseded by the bounded value-review gates below. No current approval probability is established.

| Item | Published evidence | Current disposition / remaining question |
| --- | --- | --- |
| ACR | a7a1511: official dated base snapshot and feature comparator | Keep; complete deployment pricing not claimed; independent user validation outstanding |
| Logging | 39f0052: linked sum; 7ec2326: aligned breakdown | Keep; steady-state/shared-volume assumptions remain; user validation outstanding |
| S3 requests | c2c7881: request-only rows; 0bc7b58: aligned table | Original storage-fee contradiction closed; verify operation/rate classification with real task users |
| ECS/generic comparison | 7ec2326: shared-engine disclosure, unsupported host-model promise removed | Misleading feature claim closed; independent value of both URLs NOT established; consolidation decision remains open |
| Provider-neutral storage | 154941b: linked storage/request/selected-flat-egress total | Independent-subtotal gap closed on this URL only; S3 parent still separate islands |
| Blob/ECS guides | a4adca5: official-source billing boundary correction | Representative claim corrections complete, not certification of all regional prices or all guides |
| Kubernetes/EKS | No new linked-cost implementation | Separate sizing/pricing still requires user handoff; assess independently, not automatic feature expansion |
| Remaining guide inventory | Source enumeration only; selected source/role samples | Manual review incomplete; do not label all 196 guides reviewed or approved |

### Next gate — assessment rather than automatic implementation

1. Obtain a current **whole-site** Search Console export (28 days, no page/query/device/country filter), in a separate directory so ACR evidence is not overwritten. Preserve filters and actual dates. Compare data only where windows and aggregation match; do not infer a causal effect from a few clicks.
2. Use that evidence to rank reviewed clusters and review additional representative unassessed entries. For proposed consolidation, record same user task, actual overlap, distinct functionality, internal/inbound references, and scenario compatibility. Do not redirect/noindex simply because both pages share code or lack clicks.
3. Run independent supported-task checks for storage/logging/ACR with actual users. Developer automation already checks arithmetic and interactions; it does not prove users prefer or understand the tool. These are our validation steps, not Google-mandated approval requirements.
4. Then issue a specific next-review decision with remaining risks. No automatic reapplication or claim that all site-level low-value risk is closed. User manually submits only after agreeing to that decision.

Revenue remains unverified until actual ad approval/traffic/RPM exist. Separate cash costs from maintenance hours. Do not buy traffic or make a live multi-cloud price platform to justify the archive.

Generated source inventory: 289 Astro pages (69 CalculatorLayout, 196 GuideLayout, 24 directory/info). This is complete source enumeration, NOT complete manual quality review, index count or full business validation. Machine records explicitly default to not manually assessed/hold. No automated low-value score.

Reproduce from repository root:

`node scripts/build-value-inventory.mjs '<absolute Search Console export directory>'`

Local output: `reports/value-inventory.json` (ignored by git; contains the local evidence path). The checked current export is ACR-only, 2026-10-30 through 2026-11-26, so only ONE route receives metrics. Every unmatched route has null metrics, not zero. Older whole-site export figures must not be silently spliced into this evidence window. CSV parsing supports quoted multilingual/multiline fields and BOM.

## Manual priorities grounded in current source

| Cluster / page | Actual delivered task | Mismatch / evidence | Decision before any URL removal |
| --- | --- | --- | --- |
| ACR guide | Dated East US/USD base price, feature exclusion, day-count comparison | Still not total deployment pricing; storage/replica costs intentionally excluded | Keep flagship; independent user task check and price-snapshot maintenance, not another immediate review submission |
| Log total | One workload drives ingestion/storage and optional scan sum | Steady-state only; distinct billed storage bases require specialists; old scenarios do not auto-migrate | Keep flagship, verify visitors understand boundaries; specialist URLs remain |
| ECS EC2 vs Fargate and generic Fargate vs EC2 | Both mount the same AwsFargateVsEc2Cost component without distinguishing props | ECS page claims host density, daemon/headroom/overhead model; actual component takes average instances/tasks and rates, not a host packing engine | High-priority claim correction or genuinely different tool. First choose one shared compute comparison role; assess inbound/search and saved links before redirect/merge |
| S3 request cost calculator | Mounts ObjectStorageCost, including stored GB and storage fees | Intro/excludes say it does not own storage; UI displays storage-plus-requests subtotal. GET/PUT fields do not individually collect every claimed operation class | High-priority request-only interface/model or honest narrowed scope. Do not pad prose; protect existing general storage users |
| Kubernetes cost calculator | Separate sizing and node-cost islands | Sizing output not automatically supplied to pricing; cost can still use unrelated default node count | Candidate linked workflow, with impossible scheduling propagated to cost. No full cluster total claim; control plane etc. excluded |
| Generic/S3 storage family | Shared ObjectStorageCost across four pages, plus egress/replication in some parents | Shared code alone is not duplication, but standalone outcomes need differentiation. Storage page still has independent egress subtotal | Review whether parent budget should link/sum selected lines; distinguish provider-specific assumptions before merging |
| CloudWatch scan and generic scan | Shared LogSearchScanCost | Brand title must not imply provider allowances/tiers absent from model | Scope and provider rule check, not automatic deletion |
| 30 guide pages without direct literal HTTP links | Source heuristic only | Does not prove absent evidence; layout sources and claim needs may differ | Manual claim/source check; not automatic rewriting or noindex |

ECS evidence: both pages import/mount the same component. Component inspection finds instance count/rate inputs, not daemon task or host-capacity inputs. Page wording cannot create a feature distinction. S3 evidence: request page excludes storage while rendered component includes a storage cost line. Kubernetes evidence: two separate React islands on the same route. These are publisher-value/expectation risks, not confirmed Google rejection causes.

## Next bounded work

1. Correct S3 request task delivery (small, objectively testable contradiction).
2. Resolve ECS duplicate-role/unsupported host-model claim; do not build a cluster platform just to justify two URLs.
3. Consider Kubernetes sizing-to-price linkage only after task/maintenance benefit is clear.
4. Continue representative guide review across core themes; do not claim this first pass covers all 196 guides.
5. Obtain a current whole-site export only when prioritizing beyond the known core pages; retain the ACR export separately. No need to request more repetitive backend screenshots now.

No AdSense resubmission until material value work and broader review are evaluated together. No traffic threshold, guaranteed approval or artificial completion percentage. Track cash income separately from maintenance time. No new SaaS, paid LLM or live multi-cloud pricing infrastructure proposed.

## Validation of tooling

Inventory output inspected and totals reconciled; shared-component candidates correctly expose cross-page usage, not duplicate verdicts. Three inventory tests cover CSV parsing, route normalization and unassessed status. Full suite: 354 tests passed. This release adds audit tooling/documents only; no production page, index, URL, ad or analytics setting changed.