# Weekly growth review: 2026-12-01

## Decision and starting state

**FIX — the existing Dice Probability Calculator threw on fractional faces and reported rounded values as exact outcome counts.** Correct that technical defect first. No new public page, calculator, cluster or URL. No SEO-only changes.

Repository `canghun13/tabletopmakerlab`, branch `main`. Starting local HEAD, cached origin/main and checked actual remote main: `a69e5ff034e5f035b093ac9d91f99580109ab5ed`. Clean working tree. Actual remote read before fetch; permitted fetch and fast-forward-only pull were up to date, 0/0. README, handover, November 24 review and September crawl diagnostic were the baseline. Current inventory: 100 sitemap/public URLs, 102 HTML files including two partials, 76 Tools HTML (69 interactive, six hubs, one index), 13 production JS files. No installs, discarded work or protected-area changes.

## Attachments and comparable metrics

All five current reports were readable. The pasted workflow supplied instructions; the report cells and ZIP members were treated as data. No workbook was created or modified.

| Attachment | Actual scope | Results and comparison |
| --- | --- | --- |
| GSC Performance ZIP | Aug 30–Nov 29, 92 daily web-search rows, seven tables | **35 impressions / 0 clicks / 0% CTR** in this rolling window; prior chart also 35/0 with different dates. Nov 23–29 **5/0**, preceding Nov 16–22 **1/0**. Nov 2–29 **9/0**, previous 28 days **15/0**. The seven-day lift and longer-window decline are both too small to establish a trend. |
| GSC Coverage Drilldown ZIP | Sep 4–Nov 27; all known pages, Discovered — currently not indexed only | **54**, unchanged since Sep 5, identical to the committed 54-URL cohort (0 added/removed). Nov 24 report ended Nov 16. The 1970-01-01 field on all 54 rows is an unavailable-crawl sentinel. Current total indexed, Crawled — currently not indexed and redirect identities not supplied. |
| Bing Page Traffic CSV | 52 distinct pages; no dates | **420 impressions / 8 clicks / 1.90% CTR**, prior same dimension 380/9/51 rows. |
| Bing Keyword CSV | 285 distinct keyword rows; no dates | **416 impressions / 8 clicks / 1.92% CTR**, prior same dimension 378/9/262 rows. Not additive with pages and not a measured weekly change. |
| GA4 User Behavior CSV | Nov 3–30, eight sections; prior Oct 27–Nov 23 (21 days overlap) | **96 active / 96 new / 334 events / 9.53 s engagement per active user**, prior 77/76/282/12.62 s. Direct first-user actives 68→88; no organic growth inferred. |

- GSC visible queries: the same three, 12 impressions (prior nine): `tabletop creator` 10 / position 66.70 (prior 7 / 69.14), `tabletop creator free` 1 / 63, `table top creator` 1 / 64. Page table: 19 rows totaling 158 impressions, separate from chart 35. Home 30 / 30.00 (prior 31 / 34.94), Tools 17 / 13.71 (prior 15 / 6.93), About 15 / 4.80 unchanged. Devices: desktop 34, mobile 1. No title/H1 change supported.
- Bing top pages (impressions / clicks / position): Cards per Sheet 60/2/5.38 (54/2/5.13 before), Rulebook Sections 45/1/3.49, Home 41/0/6.68 (37/1/6.30 before), Exploding Dice 30/3/4.23 (25/3/4.44 before), Playtesting & Rulebook Validation 29/0/3.93 (28/0/3.75), Reroll 24/0/5.58, Bag 21/0/6.10, Opening Hand 12/1/5.17 (11/1/5.55). Query examples: “tabletop maker” 15/0, “exploding dice calculator” 7/1, “cards per sheet calculator” 6/1, “probability problem with game tokens” 7/0. No query-to-page join and no Dice Probability page row in the current Bing export.
- GA4 sessions: Direct 89 (prior 70), ChatGPT AI 4 (unchanged), Bing organic 2 (unchanged), DuckDuckGo organic 1 (prior 2), Qwant organic 1 (unchanged), Findly 1 (`(not set)` medium). Observed organic rows total 4 vs 5; no Google organic row, not a verified zero. No verified referral, conversion or channel-to-landing attribution. Home 28 views/28 active, Rulebook Completeness 6/6, Dice Probability 3/3. No popularity claim from Direct or QA; no bot determination based on city.

## Technical health and candidates

The recent crawl architecture audit remains the baseline. All 23 representative public endpoints checked before the repair returned HTTP 200 and matched committed source. Canonical, robots, sitemap, contact, GA4 snippet and partials matched; no new site-side indexability signal. No repeat 100-URL live crawl. The Dice page, checked independently in installed Edge at 390 px, returned 200 but had a functional exception.

Judgment scores, not forecasts: search evidence 30, demonstrated gap 30, value 25, confidence 15.

| Candidate | Evidence / opportunity / risk | Score / decision |
| --- | --- | --- |
| Dice Probability | Public runtime exception and inaccurate large counts; three GA4 views are weak evidence, not a search signal. Preserve the URL and all four modes. | 72/100 (4+30+24+14), FIX |
| Cards per Sheet | 60/2, repeat query demand, already useful and recently repaired. No new intent/output gap; title changes would overfit small samples. | 28/100 (20+0+0+8), observe |
| Exploding Dice | 30/3 with relevant queries, but no new gap after previous repair; small sample. | 26/100 (18+0+0+8), observe |

Priority A was met; no separate expansion discovery or new-family count. Preserve current exclusions and prior GO/HOLD/REJECT/MERGE/NO-GO records, not revalidated this week. Last implemented cluster: Crowdfunding Audience & Campaign Analytics. Last growth upgrade: Rulebook Completeness Checker.

## Reproduction and repair

- Control before repair: `2d6` exact 7 gives **6/36, 16.67%**. On the public page, changing faces to `6.5` threw `Invalid array length` while leaving 16.67% visible, with Copy and Print enabled. Clearing the unused upper target blocked valid Exact mode. Validation accepted non-integer counts because it only required finite nonnegative values; array allocation used the fractional sides directly.
- `30d99` exact 30 has one matching outcome out of `99^30 = 739700373388280422730015092316714942252676262352676444347001`; public Number-backed counts did not equal this integer and the nonzero chance was displayed as 0.00%. The rounded total started `739,700,373,388,280,400` rather than `739,700,373,388,280,422`.
- Only the Dice handler and its private helpers, target HTML and existing fixture file changed. Enforce the existing bounds (1–30 dice, 1–100 faces), safe whole target values, and ordered inclusive endpoints; ignore and disable the upper field outside Between. A valid impossible event still yields zero. An invalid state clears results, flags the field, disables Copy/Print and suppresses the print report; correction and Reset restore it.
- The distribution counts each ordered roll with exact BigInt via a bounded sliding window. Outcome labels match their values; rare and near-certain positives remain distinguishable from impossible and certain outcomes. Target-scoped CSS wraps large values and preserves responsive and print layouts. No changes to other eight handlers, other tools, shared CSS/site JS, generator/partials, sitemap/robots, metadata, internal links, contact or protected homepage badges.

## QA before deployment

- **6,139 counted fixture cases**, including **1,070 added Dice runs**, plus complete Balance and Crowdfunding fixture suites. Independent physical face enumeration covers four modes; large exact counts checked by power and combinatorial reference formulas. Invalid, recovery, change and Reset covered.
- 100-page content audit clean; all 102 HTML files had no duplicate IDs; 13 production JS syntax checks; sitemap/canonical/robots/JSON-LD/GA4/contact/asset paths and scope preservation pass. Target W3C submitted-source test: 0 errors, one informational message. Diff check clean. The known protected homepage W3C badge issues were not addressed or retested.
- Installed Edge local: **39 geometry checks** at 1440/1280/1024/900/768/600/480/390, including 11 regression pages at 1440/390. Large exact counts, invalid/recovery, repeat/change/Reset, actual clipboard, mobile menu, valid print dispatch and print-media input/output, invalid print suppression, and review of desktop/mobile/print screenshots passed. No horizontal overflow, clipped controls, console errors/warnings, page errors or asset failures in those checks. Native printer pagination and actual GA4 delivery not tested; analytics transport disabled.

## Production verification

- Implementation `b2d10f82681df2349ecfb3cd5400f48974d7e4e1` pushed to `main`. [Exact-SHA GitHub Pages run 46574294951](https://github.com/canghun13/tabletopmakerlab/actions/runs/46574294951) succeeded December 1 at 13:15:16 KST.
- After deployment, 24 sampled public HTML/asset responses returned 200 and matched commit source. HTTP apex and HTTPS www both landed on the HTTPS apex. Target W3C public URL: 0 errors, one informational message. Target static JSON-LD parsed, canonical/robots/contact/GA4 and sitemap's 100 URLs retained.
- Installed Edge repeated all 39 checks across the eight widths and 11 regression pages. Public `2d6` exact 7 = **6/36, 16.67%**, Between 7 and 8 = **11/36, 30.56%**, and `30d99` exact 30 = **one out of exactly 99^30, <0.01%**. Fractional faces now show a useful error, not an exception or stale report. Actual clipboard, change/Reset, mobile nav, print dispatch/current inputs and invalid print suppression passed. Mobile valid/invalid and print screenshots reviewed.
- Public browser errors, warnings, page errors, internal asset failures, external asset failures, visible clipping and page overflow: **0** in checked cases. Live GA4 analytics transport was suppressed; native print pagination remains unverified.
- **Targeted FIX closed.** The closing commit updates this record and handover only; its exact SHA, Pages run and clean synchronization are checked from Git and reported separately.

## Next

1. Obtain overall indexing states and redirect identities; monitor the original 54-URL cohort without changing URLs or sitemap on count alone.
2. Obtain exact report periods for Bing dimensions and keep dated comparisons separate from snapshots.
3. Obtain channel-by-landing engagement evidence before attributing Google, Bing or AI traffic quality; choose a new weekly action only after evidence.
