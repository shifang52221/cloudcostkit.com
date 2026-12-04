# Runtime comparison pair: disposition decision

## Decision

Primary computation entry: `/calculators/aws-fargate-vs-ec2-cost-calculator/`.
Retain `/calculators/aws-ecs-ec2-vs-fargate-cost-calculator/` as a contextual entry for existing ECS references and saved scenarios. It is not a separate sizing/placement product. Do not fund a new engine merely to justify this URL; do not claim the retained pair proves distinct publisher value. No redirect, canonical/noindex change or link rewrite is implemented by this decision.

## Evidence reviewed

- Both routes mount AwsFargateVsEc2Cost with no distinguishing props. The same numeric/boolean parameter namespace and defaults are used.
- Generic entry has direct routes from the calculator directory, AWS calculator hub, EC2/Fargate tools, EC2 estimate guide and provider guide hub. ECS entry is referenced from ECS pricing, sizing, beyond-compute and platform comparison guides/tools. Source occurrences are internal-reference evidence, not backlink counts or real referral sessions.
- Whole-site November 4–December 1 export: generic entry 12 impressions, zero clicks, position 42.08; ECS entry absent from export. Absence is unknown search evidence, not proven zero audience, no indexing or no inbound links. These small figures do not select a canonical by themselves.
- Parameter hook reads URL first, then localStorage keyed by current pathname. Persisted values live in `cck:calc:<pathname>:<normalizedKey>`. Matching query keys can be preserved by a planned redirect, but path-local state is not transparently recovered after a server redirect.
- Toolbar saved scenarios hold named original URLs. Scenario names/local values are browser-local; a source audit cannot count or migrate actual visitor records. External backlink data and independent user observations were not supplied.

## Operational interpretation

Treat this as one engine with contextual documentation, not two products. Existing shared-engine disclaimers remain important. No expansion or new independent SEO promise for the contextual entry. AWS hub now promotes only the generic runtime calculator as a tool card, with ECS retained in a shared-context explanation. Other contextual links and saved scenarios remain intact. Validation: 367 tests pass, type check 539 files zero errors/warnings and six hints, build passed. Desktop/390/320px confirmed context text and no document overflow. This is not URL consolidation or evidence of independent user preference.

This closes the disposition question as KEEP CONTEXT / ONE PRIMARY, with residual inventory risk explicitly accepted. Further external-link data is desirable but is not an indefinite mandatory prerequisite to a review recommendation. A retained duplicate-like entry may still weaken site-level quality; no evidence guarantees that this decision resolves AdSense concerns.

## If consolidation is later chosen

Plan a query-preserving permanent redirect, update internal references to the chosen primary, preserve useful ECS guidance or route it to the existing guide, and verify old query scenarios and browser-local state. A transition page/client state migration may be needed before permanent redirect for legacy local values. Test default-key removal against prior values; saved links may omit defaults. Do not silently transfer an unvalidated cheaper cost into a claim of equivalent fleet capacity.

## Next review decision

No more runtime feature work in this phase. One independent supported storage task remains unobserved; owner can either supply actual feedback or explicitly accept the usability uncertainty. Then issue a submit/hold decision with site-wide limitations, not an artificial traffic threshold. No AdSense account action is performed by this document.