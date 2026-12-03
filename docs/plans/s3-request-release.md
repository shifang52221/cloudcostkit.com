# Request-only worksheet and value-ledger checkpoint

## Delivered

The S3 request route formerly mounted ObjectStorageCost, contradicting its storage exclusion. It now mounts a request-only component: separate GET, PUT, LIST, HEAD, multipart API calls and other-class rows, optional activation, per-1k/per-10k/per-million rate units and automatic subtotal. No capacity/storage charge is introduced. All original general-storage routes remain unchanged.

Default GET/PUT rates are illustrative, not current AWS pricing. Optional lines default to disabled and zero; users must confirm applicable rates. Multipart calls must not also be counted under PUT. Mixed rates within one class require separate scenarios; this is not an AWS operation classifier, tier/allowance engine or total S3 bill. Byte retrieval, network, storage and other charges remain excluded.

New S3Requests keys use shared URL/storage/save/reset infrastructure. Old ObjectStorageCost keys are not auto-migrated; page explicitly instructs re-entry because the former worksheet included storage. No URL deletion/noindex or automatic redirect introduced.

## Validation

357 tests passed; type check 533 files, zero errors/warnings and six hints. Chrome at 1366/390/320px verified $45 default request subtotal, $65 after doubling GET count, reload restoration, blank suppression, reset and no document overflow or captured runtime exceptions. Rate-unit equivalence tested in production model. These are engineering tests, not independent user validation or AdSense certification. Final build and live deployment checks remain separate gates.

## Audit tooling included

Source inventory generator and first-pass findings accompany this release. Source enumeration covers 289 Astro files; only representative clusters are manually reviewed. Current Search Console export is ACR-only; unmatched pages get null, not zero metrics. Local reports output is ignored and local user paths are not committed. Shared components are review candidates, not duplicate verdicts. Next priorities remain ECS scope mismatch and possible Kubernetes linkage; no automatic mass rewriting or deletion is authorized by the ledger.