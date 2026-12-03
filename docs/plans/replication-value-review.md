# Replication entry review — 2026-12-03

Read-only review of storage-replication and s3-replication source pages and shared StorageReplicationCost. No production/index/URL changes. AdSense rejection cause remains site-level low-value, with no identified offending URL.

## Search evidence

Whole-site export November 4–December 1: generic replication 0 clicks/1,250 impressions/position 10.35; S3 replication 1/200/23.09. These different aggregate outcomes do not establish that one page is more useful or justify redirecting one to the other. Visible whole-site queries include copy storage pricing (29 impressions), replicated pricing (20), and s3 replication cost (7); cannot map them to a specific page without a page filter. Large unreported query coverage prevents confident intent attribution. No universal expected CTR used.

## Current delivered task

Both routes mount the identical StorageReplicationCost component with no distinguishing props. Cost = copied monthly GB times supplied rate. Optional peak multiplies volume, not backfill duration, destination count, billing rules or recovery backlog. Generic title names S3 CRR/SRR, while S3 exclusions explicitly leave provider rules outside the calculation. Generic description promises separation of replica storage and adjacent request costs but UI has no inputs for those lines: prose exclusions, not a full budget.

Helpers: event count times decimal KB => daily GB, then daily GB times a fixed 30.4 => monthly GB. Two separate buttons both labelled Use estimate apply successive steps. Helper inputs are local useState; main monthly volume/rate/peak parameters persist. A shared link reproduces final volume but not the measurements used to derive it. This is an explanation/reproducibility gap, not proof the final formula is wrong.

One monthly-rate input cannot automatically distinguish region/path exemptions, transfer versus feature rate, multiple destinations, destination retained storage, requests, one-time dataset copies or fees already included in a redundancy SKU. Direction and billing basis need provider evidence. Do not treat changed data as universally the only driver: explicit initial copy/backfill can include the full selected dataset. Do not double-add feature and transfer fees without checking which source rate includes each.

## Decision

Implementation checkpoint: narrowed generic title/description/intro to one movement/feature fee; shared output now explicitly says subtotal and lists exclusions. Helper buttons identify the value they apply and disclose fixed 30.4 days/non-persisted helper inputs. Both pages retain URLs/keys and share the same unchanged formula; S3 entry discloses that no extra AWS engine is added. Initial copy/backfill may include a full selected dataset. Added independent scroll containment to comparison tables. No consolidation/noindex performed. Source references appear in 13 and 7 files respectively, not a count of backlinks. 362 tests passed; type check 536 files zero errors/warnings and six hints; build passed. Fresh-server Chrome 390/320px tested both pages: $50 defaults, event-to-day-to-month conversion to 2,918 GB/$58.36 and no document overflow/runtime exceptions. Previous stale development instance did not pass and was not accepted as release evidence. Production verification separate.

Hold both URLs and current production. Do not broaden the generic calculator into a full multi-provider model merely to justify its exposure. Do not assert different independent tasks just by editing introductions. This pair remains a consolidation/role decision candidate, not an automatic noindex/delete action.

Next evidence: generic replication page filtered 28-day queries with dates/filter file retained. Then classify observed intent: unit-fee multiplication, actual S3 budget, provider price lookup, or unrelated replication topics. One page-specific export is enough; no repeat device-table investigation.

If narrow conversion dominates, narrow the promise and simplify a reproducible input-to-volume flow. If provider budget dominates, a separate supported scope needs verified request/storage/transfer boundaries before implementation. If no meaningful difference between routes is supported, evaluate stronger canonical destination, internal/external references and scenario compatibility before consolidation. Keep useful specialist guides only when they add measurement or provider evidence, not repeated cost-driver prose.

## Approval/profit implication

This is a concrete sample of brand/keyword breadth exceeding delivered task depth. It supports reviewing similar inventory; it does not prove Google's internal rejection trigger. No recommendation for immediate resubmission, paid traffic or a theme change. Existing storage/log/ACR flows should receive independent task testing while disposition evidence is gathered.