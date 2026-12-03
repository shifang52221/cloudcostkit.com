# ECS scope correction and result alignment

Shared-result inspection found LinkedLogBudget still used default dt/dd indentation. Replaced with a semantic, scroll-contained two-column breakdown: calculation on left, fee/excluded status right. S3 already has equivalent request breakdown. No cost formulas changed.

Both Fargate/EC2 routes still mount the same engine. Removed ECS host-density/placement engine claims and clarified that independently entered task/instance counts must be validated for equivalent capacity separately. Generic entry no longer redirects the expectation of automated placement to the ECS page. ECS notes remain context, not a new feature. Neither route removed or noindexed; consolidation remains an evidence-dependent decision, not solved by prose.

Chrome: three pages (linked logging, ECS comparison, generic runtime comparison) at 1366/390/320px, nine cases. Actual controls present; logs have paired row positions and equal fee-column right edges; shared-engine disclosures present. Generic legacy scenario table initially overflowed 320px; isolated scrolling fixed it. Recheck passed all nine cases with no captured runtime errors. Full suite 358 tests; type check zero errors/warnings, six hints; final build passed. These are developer visual/functional checks, not every possible browser/long-value state or user research. Deployment verification separate.

Scope labels correct misleading capability claims; they do not establish independent search value for both URLs or guarantee AdSense approval. Continue value review rather than immediate resubmission.