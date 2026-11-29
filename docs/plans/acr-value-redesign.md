# ACR value redesign: design gate, not another approval patch

## Decision and retrospective

The latest owner-provided AdSense response again identifies low-value content. Earlier readiness/closeout reports describe technical releases; they must not be interpreted as present approval readiness. Suspend repeat submissions based solely on build/route success. Site age and prior investment do not establish audience value.

Preserve the existing ACR URL and current production while validating this specification. No mass noindex, theme change, new article batch, live-price platform or paid account connection is proposed. ACR is one sample, not the proven cause of a site-level rejection.

## Verified observations

- Owner supplied a 28-day page export for 2026-10-30 through 2026-11-26: 1,218 impressions, two clicks, position 9.69. Visible queries ask pricing, cost, Premium and tier differences. Query/country/device subtotals were 575 impressions/one click; the reason remains unresolved. Do not calculate complete device/query shares from those rows.
- Exposure growth on November 16 preceded the November 19–20 releases. No causal growth claim follows from timing.
- Owner's localized SERP screenshot shows an AI overview with base rates, official results, third-party comparisons and the official calculator. It is a session-specific screenshot, not universal ranking or measured AI-overview click loss. The Search Console owner card is not a public organic result.
- Read C3X's container-registry-cost-comparison and azure-container-registry-cost articles. Both give approximate base prices immediately and point to a Terraform product. Neither establishes competitors' AdSense approval or accurate universal break-even. Other pictured third-party articles have not been fully read.
- Official Microsoft retail API query for eastus/Container Registry returned USD Consumption base rates: Basic 0.1666/day, Standard 0.6666/day, Premium 1.6666/day. Thirty-day products are 4.998, 19.998, 49.998, rounded for display. This is a retrieved snapshot, not a negotiated quote or guarantee of current global rates.
- SKU documentation lists included capacity as 10/100/500 GiB and Premium feature gates including Private Link/geo-replication. Retail storage meter says GB/Month. The equivalence, included-allowance mapping, time prorating and replica treatment must be documented before automatic excess-cost comparison. API effectiveStartDate is not a verification date.

## User task matrix

| Task | Existing delivery | Required improvement | Release gate |
| --- | --- | --- | --- |
| Find a base price | Mostly cost-driver prose and a simulated example | Compact conditional daily/30-day base table | Source snapshot, region, currency, fetch date, exclusions |
| Identify an eligible tier | General Basic/Standard/Premium advice | Explain feature exclusions from declared needs | Verified feature rules; no unsupported throughput claims |
| Compare storage scenarios | Generic storage links require manual adjustments | Show included/excess quantities without charging allowance twice | Official unit and billing-period contract resolved |
| Choose upgrade versus overage | Qualitative warnings | Side-by-side eligible scenario breakdown | Same assumptions and time basis; exclude unknowns visibly |
| Share reasoning | Article links, general toolbar | Share inputs, rates, source snapshot and caveats | Reload equivalence, no financial values sent to analytics |

## Minimum viable interface

One page: concise answer -> dated regional base-price table -> bounded comparison -> worked interpretation -> official evidence and exclusions. Rewrite/remove repetitive paragraphs as the task improves; do not append another checklist to the existing long article.

Progressive inputs:
1. Billing days (calendar period with explicit day count), supported region/currency snapshot or clearly custom rates.
2. Requirements: Private Link/geo-replication, each yes/no/not sure. Unknown means ask the user to verify, not assume no.
3. Average stored quantity with an explicit unit selector and unit explanation. Missing is not zero. Offer a clearly labeled sample, not automatic hidden assumptions.
4. Advanced costs separately: known network/build/add-on amounts. Unknown amounts remain excluded; zero is a deliberate user choice.

Result: feature-eligible options, base amount, allowance/excess quantity, verified modelled charges, difference, unknown exclusions and reason. Never label an incomplete subtotal the total bill. Do not recommend a cheaper tier that lacks a required feature. Do not claim a tier can handle a production workload without throughput evidence. Single-region comparison is the first supported scope; requesting replication should explain Premium eligibility and unresolved replica costs, not fabricate a full multi-region total.

No credentials, bill upload, chat model call or subscription needed. Intelligence is explicit rule evaluation, safe assumptions and a usable explanation, not an AI badge.

## Price and maintenance contract

- Store an auditable static snapshot with exact official API URL/filter, product, SKU, meter, unit, region, currency, retail price, price type, tier thresholds, effective date and retrieval timestamp. Fetch all pages if pagination exists. Reject ambiguous/missing records; do not treat zero/missing as the same thing.
- Recheck rates before publication. Display snapshot age; if no current verification exists, mark it as dated and allow custom values rather than calling it live. Do not overwrite a valid snapshot with a failed fetch.
- Explain that retail, contract, tax and currency conditions differ. Do not silently convert units because labels look similar.
- First gate can publish a verified base-price reference without a complete cost engine. Full tier-versus-storage recommendation waits for billing-unit resolution; don't build a polished UI over unverified arithmetic.

## Acceptance tests

Functional: source arithmetic (0.1666 x 30 = 4.998); 28/30/31 days; below/exactly at/above allowance; byte-unit conversion round trips; zero and missing inputs distinct; invalid/negative/nonfinite values; custom-price isolation; required Premium feature excludes Basic/Standard; unknown feature yields no definitive recommendation; replication cannot appear as a complete single-region quote; failed price refresh preserves provenance.

Experience: a new visitor can find base cost, explain one tier exclusion and calculate a supported scenario without leaving the page. Test with a few actual users; a handful validates usability, not market size. Desktop/mobile keyboard labels, focus, errors, table scrolling, copy/share/reset, SSR hydration and restored parameters all checked. No horizontal document overflow at 320/390/768/1366px. No misleading output flash during restoring state.

Privacy: scenario links are readable by recipients and may reach browser/hosting logs; warn against confidential data. Network check initial and updated analytics, referrer and automatic events; do not assert that page-view sanitization covers every third party.

Content: each front-page promise has a corresponding answer/action. Sources support rules, not just a generic pricing-homepage link. Simulated and official examples visually distinct. Dates reflect actual scope of change; no historical review claims invented.

## Wider site review (not ACR-only approval plan)

Before reapplying, create a current all-URL ledger of role, task, price maintenance burden, result delivered, overlap and evidence. Technical inventory already exists but is not a task/value review of all pages. Deep-review representative clusters (storage/egress, logging, compute, networking) including high-exposure entries and genuinely nonindexed narrow utilities. Retain zero-click pages unless independent value/duplication analysis supports another disposition.

Known logging example: retention component duplicated inside overall log page; tiered storage overlaps but adds archive/compression. Overall log page contains independent calculators rather than a linked budget. Review whether to integrate a shared workload and real total before expanding page count. Remaining decimal GB-to-TB helper in LogRetentionStorage is a concrete defect, not a proven rejection cause. Record and fix in a separate tested accuracy release; do not claim the previous unit audit was exhaustive.

## Sequence and stop rules

### Phase-one implementation checkpoint

Official East US/USD base-price snapshot retrieved 2026-11-29, with source filter and individual meter identifiers preserved in `src/lib/acr-base-prices.json`. A manual refresh script validates a unique positive Consumption daily meter for each tier before writing, follows pagination, and does not run automatically on site builds. SKU feature/allowance evidence remains separately linked.

Added the dated base-fee reference and a browser-only feature comparator on the existing guide URL. Requirements default to unknown; a required Premium feature excludes lower tiers without claiming performance qualification. Only base registry fees are computed. No stored-volume, replica or custom-rate calculation is claimed. Comparison inputs are memory-only, not URL-persisted. Copy includes assumptions, provenance and exclusions; denied clipboard access reveals a selectable text fallback cleared when inputs change. Updated the obsolete no-fixed-price paragraph and page date, removed the invented-price example. Wider article consolidation remains a later review, not completed here.

Validation: 349 tests passed; type check 525 files, zero errors/warnings and six hints; production build passed. Chrome functional checks at 1366/390/320px cover default unknown state, required feature exclusions, blank days, 31-day arithmetic, reset and denied-clipboard manual-copy content with no runtime exceptions or document overflow. Earlier layout check also covered 768px. Automatic clipboard success across browsers has not been established. Production deployment and live checks must be recorded independently. This checkpoint is not a reason to resubmit AdSense or generalize the feature across all pages.

1. Resolve ACR price provenance/unit contract; prepare before/after task map. No production change at design stage.
2. Implement a bounded ACR reference and supported comparison only after evidence gates; replace redundant prose, preserve URL.
3. Test independent task completion; if users still need to rebuild the worksheet elsewhere, revise function rather than add words.
4. Complete wider page-role review and known defect closure. Do not assume one flagship fixes all inventory.
5. Consider another AdSense review after material value changes, not a fixed waiting period or traffic threshold. Preserve exact response; no approval probability promised.
6. Observe search and actual task use separately. A four-week checkpoint may expose trends but low counts and crawl lag limit inference. No mandatory SaaS migration if advertising remains the owner's goal.