# Tabletop Maker Lab — Project Handover

## Current state (updated 2026-12-23)

- **Maintainer:** Claude (from 2026-12-23; previously Codex). Repository `canghun13/tabletopmakerlab`, branch `main`, GitHub Pages + Cloudflare.
- **Inventory:** 104 public pages = 4 core + Tools index + 6 workflow hubs + 68 tools + Guides index + 14 guides + Reference index + 9 reference pages. All in `sitemap.xml`. Two redirect stubs (not in sitemap, `noindex`): `advance-recoupment-calculator.html` → Royalty Calculator, `freight-cost-per-game-calculator.html` → Landed Cost Calculator.
- **How pages are built:** static HTML. Header/footer come from `partials/` via `python3 tools/build_partials.py`. Shared assets use `?v=YYYYMMDD` cache keys.
- **Not published:** `README.md`, `handover.md`, `research/`, `tools/*.py`, fixture and QA scripts (`_config.yml`).
- **Tests:** `node tools/<name>_fixtures.js` (8 suites), `python3 tools/content_audit.py`.
- **Search status (data supplied 2026-12-23):** Google 54 "Discovered – not indexed" (same 54 URLs since 2026-09-05) + 19 "Crawled – not indexed" (all last crawled 2026-07-24 to 08-01, before the December rewrites; list in `research/crawled-not-indexed-2026-12-23.json`). First Google click recorded 2026-12-15. Bing page report 449 impressions / 9 clicks / 54 pages. No ads on the site yet.
- **Protected area:** directory badge block below the homepage footer is managed by the owner. Do not edit, delete or refactor it.
- **Contact email:** `canghun13@naver.com`.

### Standing decisions

- Platform fees (Kickstarter, Gamefound) are stated as numbers with official sources and a review date on the page.
- Calculator default inputs are illustrative examples, labelled as editable assumptions; they are not market data.
- Titles, H1s and URLs may change when the page content changes; `lastmod` is set only for pages whose content actually changed, with that date.
- Local QA must block GA4 requests. On 2026-12-23 a handful of live-site checks in a cloud browser did load GA4 normally, so a few page views that day may be QA.
- Overlapping tools were merged (Advance Recoupment into Royalty, Freight per Game into Landed Cost). Remaining tools each answer a different question.
- The homepage badge block is owner-managed: badges, links and images are not changed. Its HTML syntax errors were fixed on 2026-12-23 at the owner's request.

## Project overview

- **Site:** <https://tabletopmakerlab.com>
- **Positioning:** Free tools for board game designers, creators & publishers.
- **Audience:** Board game designers, tabletop creators, indie publishers, crowdfunding creators, and prototype makers.
- **Hosting:** GitHub Pages with Cloudflare DNS/CDN and HTTPS.
- **Analytics:** GA4 `G-V25YKRCX01`.
- **Source of truth:** This GitHub repository. Always pull it before working.

This is a practical creator workbench, not a generic board-game playing site. Its five work areas are Game Math, Components, Production, Crowdfunding, and Publishing.

## Technical and content rules

- Use only static HTML, CSS, and vanilla JavaScript; no database, backend, or framework.
- Mobile-first, responsive, accessible HTML.
- Every public page must have its own title, meta description, canonical, robots meta, viewport, Open Graph tags, favicon, and GA4 snippet in `<head>`.
- Reuse `/partials/header.html` and `/partials/footer.html` via `assets/js/site.js`; do not put SEO head tags in partials.
- Do not create thin placeholder pages in bulk. Build a small number of useful anchor tools first.
- Do not claim real-time manufacturer data or invent production pricing. Inputs and assumptions should be explicit.
- Keep the visual direction a professional prototype lab / production-planning desk. Avoid generic player-site or copied-template design.

## Anchor tool roadmap

1. Board Game Box Size Estimator
2. Sleeved Card Stack Calculator
3. Component Volume Calculator
4. Punchboard Token Yield Calculator
5. Cards per Sheet Calculator
6. Custom Dice Probability Calculator
7. Bag / Token Draw Probability Calculator
8. Landed Cost Calculator
9. Manufacturer Quote Comparison
10. Board Game Royalty Calculator
11. Pledge Tier Margin Calculator
12. Backer Break-even Calculator

## Standard workflow

1. Check status and pull latest `main`.
2. Read all of `README.md` and this file.
3. Review existing structure, design conventions, and active work.
4. Implement only the requested scope.
5. Run automated checks and browser rendering checks.
6. Add a dated work log here, then commit and push.

## 2026-07-23 - Phase 1 foundation

### Completed

- Replaced the unreadable, incorrectly encoded handover file with UTF-8 project documentation.
- Built the static, mobile-first foundation: homepage, Tools hub, Guides hub, Reference hub, About, Contact, and Privacy.
- Added independent Tabletop Maker Lab design system, SVG favicon, reusable header/footer partials, and shared vanilla JS navigation loader.
- Created required `/assets/css`, `/assets/js`, `/assets/icons`, `/partials`, `/tools`, `/guides`, and `/reference` structure.
- Added SEO and GA4 baseline to every public page, plus `robots.txt`, `sitemap.xml`, and `llms.txt`.

### Changed files

- `README.md`, `handover.md`, `index.html`, `about.html`, `contact.html`, `privacy.html`
- `tools/index.html`, `guides/index.html`, `reference/index.html`
- `assets/css/site.css`, `assets/js/site.js`, `assets/icons/favicon.svg`
- `partials/header.html`, `partials/footer.html`, `robots.txt`, `sitemap.xml`, `llms.txt`

### QA

- `git diff --check`: passed.
- Public-page checks passed for 7 pages: title, description, canonical, robots, viewport, Open Graph, GA4, and one H1.
- Internal absolute-link targets, duplicate IDs, and `sitemap.xml` XML parsing: passed.
- `assets/js/site.js` syntax parsing: passed.
- In-app browser could not reach this isolated local preview server or the deployed domain because its connection policy blocked navigation. Run a rendered desktop/mobile check against the deployed domain from an unrestricted browser; do not consider that check complete until then.

### Remaining issues

- Anchor calculator pages and their calculation logic are intentionally not implemented in Phase 1.
- Contact uses a mailto link because the project has no backend or form service.

### Recommended next work

1. Build the Board Game Box Size Estimator as the first substantive calculator page, including methodology, examples, limits, and related links.
2. Add the Sleeved Card Stack Calculator and Component Volume Calculator using the same reusable calculator UI patterns.
3. Turn the most relevant Guides and Reference entries into substantive supporting content as each tool launches.

### Commit

- `9b72d62` - `Build Tabletop Maker Lab phase one foundation` (pushed to `main`)

## 2026-07-23 - Deployed browser rendering verification

### Completed

- Verified the deployed GitHub Pages domain directly in the in-app browser: `https://tabletopmakerlab.com`.
- Rendered and checked Homepage, Tools, Guides, Reference, About, Contact, and Privacy at desktop `1440x1000` and mobile `390x844` viewports.
- Confirmed Header/Footer partial injection, stylesheet application, shared JavaScript execution, favicon link, GA4 ID, canonical URL, one visible H1, and no `.html">` markup leak on every checked page.
- Confirmed the deployed `/tools/` category anchors (`game-math`, `components`, `production`, `crowdfunding`, and `publishing`) exist. Root-relative navigation works from the GitHub Pages deployment paths.
- Confirmed no horizontal scroll, offscreen visible text, or non-nested text-box overlap on the seven pages at both viewports. Mobile menu opens correctly without overflow.
- Browser console error log was empty after the full page sweep.

### Verification method

- Used the deployed domain rather than a local server. The browser session was initialized with `https://tabletopmakerlab.com/`, which allowed direct rendering and avoided the prior isolated-localhost connection policy problem.
- Visually inspected the desktop homepage and mobile homepage/menu and Tools hub. The remaining pages were rendered directly and checked with DOM geometry, CSS state, and runtime-console inspection at both target viewports.

### Changed files

- `handover.md` only. No product features, calculators, design, or site content were changed.

### QA

- Desktop: all 7 pages passed partial, CSS/JS, favicon link, GA4, canonical, visible content, internal root-link shape, no horizontal overflow, and no text-box overlap checks.
- Mobile: all 7 pages passed partial presence, card-width, visible-text bounds, no horizontal overflow, and no text-box overlap checks.
- Console: no errors.

### Remaining issues

- None found in the Phase 1 public-page rendering verification scope.

### Recommended next work

1. Begin the first substantive anchor calculator only after preserving this browser verification procedure.
2. Re-run this deployed-domain sweep whenever shared CSS, header/footer partials, routing, or analytics code changes.

### Commit

- Pending this browser-verification handover commit and push.

## 2026-07-23 - Phase 2 Components & Box Planning calculators

### Completed

- Added five working, static calculator pages: Board Game Box Size Estimator, Sleeved Card Stack Calculator, Component Volume Calculator, Punchboard Token Yield Calculator, and Cards per Sheet Calculator.
- Added reusable calculator UI styles and vanilla JavaScript for live updates, validation-safe numeric handling, Reset, Copy Results, Print, ARIA live results, and WebApplication JSON-LD.
- Updated the Tools hub Components section and sitemap with the five released tools.

### Calculation methods

- Box estimator: sums simple card, dice, token, and folded-board volumes, then applies a user-controlled planning allowance and reports an equivalent internal cube.
- Sleeved stack: calculates card thickness plus selected sleeve layers, optional compression, and deck-well clearance.
- Component volume: calculates cuboid or cylinder/disc volume by quantity, then applies packing allowance.
- Punchboard yield: calculates a conservative rectangular row/column grid after margins and gutters; circle mode uses diameter as the planning footprint.
- Cards per sheet: compares simple normal and 90-degree rotated rectangular grids after bleed, gutter, and margins.

### Changed files

- `assets/css/calculators.css`
- `assets/js/calculators.js`
- `tools/index.html`
- `tools/board-game-box-size-estimator.html`
- `tools/sleeved-card-stack-calculator.html`
- `tools/component-volume-calculator.html`
- `tools/punchboard-token-yield-calculator.html`
- `tools/cards-per-sheet-calculator.html`
- `sitemap.xml`, `handover.md`

### QA

- Static checks: calculator-page SEO essentials, canonical, GA4, H1, calculator CSS/JS references, duplicate IDs, sitemap XML, and JavaScript syntax passed.
- Deployed browser checks: all five pages loaded Header/Footer partials, canonical, GA4, initial finite results, and no horizontal overflow.
- Interaction checks: one changed-input and Reset cycle passed for each calculator. Initial -> changed results: Box `9.6` to `6.9 cm` equivalent side; Stack `64.6` to `20.2 mm`; Volume `97` to `1 cm3`; Punchboard `234` to `144 tokens`; Cards per Sheet `42` to `24 cards`.
- Mobile `390x844`: all five pages passed input/button bounds, visible results, partial loading, and no horizontal overflow. Browser console error log was empty.

### Browser verification

- Used the deployed domain directly at desktop and mobile widths. A mobile screenshot call timed out in the browser automation layer, but DOM geometry and runtime checks completed successfully; do not treat that screenshot timeout as a site console error.

### Remaining issues

- Results intentionally remain planning estimates. Final print imposition, die-cut nesting, sleeve behavior, and box/insert specifications must be confirmed with physical samples and suppliers.
- The deployed browser did not expose the dynamically injected JSON-LD after the final calculator-script deployment, despite the source implementation. Treat deployed JSON-LD verification as pending; replace it with static per-page JSON-LD or cache-bust the shared script before claiming completion in a future SEO pass.

### Recommended next work

1. Add substantive Components guides/reference material and link it from each calculator as those pages are written.
2. Consider multi-component rows for Component Volume Calculator only after a clear creator workflow and QA plan are defined.
3. Re-run deployed browser verification after any shared calculator CSS/JS change.

### Commit

- `70087ec` - `Add components planning calculators`
- `20e2080` - `Document phase two calculator QA`
- `36de454` - `Ensure calculator schema markup loads`
- Pending final note about deployed JSON-LD verification.

## 2026-07-23 - Static calculator JSON-LD stabilization

### Completed

- Removed both dynamic JSON-LD injection blocks from `assets/js/calculators.js`; calculator logic and UI were not changed.
- Added one static `application/ld+json` block directly inside the `<head>` of each of the five calculator pages.
- Each schema contains a page-specific `WebApplication` and `BreadcrumbList` in an `@graph`; no price, rating, author, FAQ, or unsupported feature data was added.

### Changed files

- `assets/js/calculators.js`
- `tools/board-game-box-size-estimator.html`
- `tools/sleeved-card-stack-calculator.html`
- `tools/component-volume-calculator.html`
- `tools/punchboard-token-yield-calculator.html`
- `tools/cards-per-sheet-calculator.html`
- `handover.md`

### Validation

- Local source validation parsed the static JSON-LD for all five pages successfully.
- Each page has exactly one static JSON-LD block with a `WebApplication`, a three-item `BreadcrumbList`, a tool-specific name/description, and a schema URL equal to its canonical URL.
- HTML SEO essentials, duplicate IDs, dynamic JSON-LD removal, sitemap XML, and JavaScript syntax checks passed.
- Google Rich Results Test / Schema.org Validator was not used because this environment did not provide a reliable external validator connection.

### Deployment verification

- After pushing `ca1fd0d`, the deployed custom domain continued to serve the previously cached calculator HTML and dynamic JSON-LD, including on query-string cache-bypass attempts. Therefore, the deployed static JSON-LD existence check is **not passed** yet.
- This is a deployment/cache propagation observation, not a source JSON parsing failure. Recheck the five deployed URLs after the GitHub Pages/Cloudflare cache refresh; expected result is one JSON-LD block per page with `@graph`, `WebApplication`, and `BreadcrumbList`.

### Remaining issues

- Pending only the deployed-domain cache refresh and final five-page static JSON-LD confirmation. Do not describe deployed static JSON-LD as verified until that check is complete.

### Recommended next work

1. Re-run the five deployed JSON-LD checks after cache refresh, then update this handover with the final result.
2. After SEO verification closes, begin the Production calculator cluster in this order: Manufacturer Quote Comparison, Landed Cost Calculator, Freight Cost per Game, Production Overage Calculator, then Defect / Replacement Copy Reserve.

### Commit

- `ca1fd0d` - `Embed static calculator schema markup`
- Pending documentation commit for this verification result.

## 2026-07-23 - Deployed static JSON-LD root-cause verification

### Actual cause

- GitHub Pages was not serving a different branch, directory, build artifact, or duplicate calculator file. The apparent mismatch came from a persistent in-app browser document that continued to expose an older DOM with the former dynamic schema marker.
- Direct HTTP retrieval of the deployed custom-domain HTML shows the current static source. This conclusion is based on response-body comparison, not a cache assumption.

### Repository and deployment trace

- All five calculator HTML files on `main` contain one direct `<script type="application/ld+json">` block in `<head>`.
- The repository has no GitHub Actions workflow, alternate Pages build configuration, `_config.yml`, or `docs/` deployment root. Root `CNAME` contains `tabletopmakerlab.com`.
- No duplicate file names were found for the five calculator targets.
- GitHub Pages responded from `Server: GitHub.com`; no HTML build or overwrite process is present in this repository.

### Deployed verification

- Compared the raw `main` file from GitHub with the deployed `https://tabletopmakerlab.com/tools/...` response for all five tools. Each raw/deployed pair was byte-for-byte identical by SHA-256.
- Each deployed page has exactly one `application/ld+json` block, includes an `@graph` containing its page-specific `WebApplication` and three-item `BreadcrumbList`, has no `data-calculator-schema` dynamic marker, and has schema URLs equal to the canonical URL.
- Verified targets: Board Game Box Size Estimator, Sleeved Card Stack Calculator, Component Volume Calculator, Punchboard Token Yield Calculator, and Cards per Sheet Calculator.
- No calculator logic, design, routes, or production tools changed during this verification-only pass.

### Changed files

- `handover.md`

### Remaining issues

- None in the static JSON-LD deployment scope. If a browser inspection disagrees again, fetch the response body directly before diagnosing Pages configuration or cache behavior.

### Recommended next work

1. When authorized, begin the Production calculator cluster with Manufacturer Quote Comparison, followed by Landed Cost Calculator, Freight Cost per Game, Production Overage Calculator, and Defect / Replacement Copy Reserve.
2. Keep the direct raw-vs-deployed response comparison in the release QA checklist for future schema changes.

### Commit

- Pending this root-cause verification handover commit and push.

## 2026-07-23 - Phase 3 Production calculator cluster

### Completed

- Added five working static Production tools: Manufacturer Quote Comparison, Landed Cost Calculator, Freight Cost per Game Calculator, Production Overage Calculator, and Defect & Replacement Copy Reserve Calculator.
- Added `assets/js/production-calculators.js` for shared input validation, live calculation, Reset, Copy Results, and Print behavior without changing the existing Components calculator script.
- Added `assets/css/production-calculators.css` for the quote table and reserve/freight scenario layouts, while retaining the established calculator design system.
- Updated the Tools hub Production section and `sitemap.xml`. Homepage Production navigation already targets `/tools/#production` and now reaches released tools.
- Added direct, page-specific static JSON-LD to all five pages. Each contains a `WebApplication` and a three-item `BreadcrumbList`; no dynamic schema insertion, supplier data, real-time rate, price, rating, or author claim was added.

### Calculation methods

- Manufacturer Quote Comparison: totals manufacturing, tooling/QC/other fixed costs, freight/duty/customs/inbound logistics, and quantity times other per-unit costs for three entered quotes; exposes total and per-game comparisons and warns when quantities differ.
- Landed Cost: combines entered manufacturing, logistics/import, and other costs; divides by entered production quantity and reports category shares.
- Freight Cost per Game: divides entered total shipment logistics costs by shipment quantity; 80% and 120% quantity scenarios only change allocation and do not estimate shipping rates.
- Production Overage: adds target sellable copies, replacement reserve, and non-sale copies, protects that post-defect requirement with the entered defect allowance, then applies an optional rounding increment. Defect allowance, customer-service reserve, and non-sale copies remain separate.
- Defect & Replacement Reserve: derives expected defects from the entered quantity, applies claims to expected sellable copies, then adds spare-component and fixed service reserves. Lean/Base/Conservative outputs are stated planning multipliers, not defect forecasts.

### Changed files

- `assets/css/production-calculators.css`
- `assets/js/production-calculators.js`
- `tools/manufacturer-quote-comparison.html`
- `tools/landed-cost-calculator.html`
- `tools/freight-cost-per-game-calculator.html`
- `tools/production-overage-calculator.html`
- `tools/defect-replacement-copy-reserve-calculator.html`
- `index.html`, `tools/index.html`, `sitemap.xml`, `handover.md`

### QA

- JavaScript syntax passed for `production-calculators.js` and `site.js`; `sitemap.xml` parsed successfully; `git diff --check` passed.
- Local browser DOM checks confirmed one H1, Header/Footer partials, GA4 ID, canonical URL, static JSON-LD with `WebApplication` and `BreadcrumbList`, finite default output, no `.html">` leak, and no horizontal overflow on all five new tools.
- Calculation/Reset checks: Quote winner `Quote 3 → Quote 1 → Quote 3`; Landed Cost `$25,850.00 → $30,050.00 → $25,850.00`; Freight `$1.87 → $3.73 → $1.87`; Overage `3,300 → 3,500 → 3,300`; Reserve `115 → 232 → 115`.
- Negative input checks on each tool displayed the validation message and preserved finite output (no `NaN` or `Infinity`).
- Browser rendering at desktop `1440x1000` and mobile `390x844` passed for all five Production tools and the Tools hub: Header/Footer present, controls inside viewport, and no horizontal overflow. Homepage Production link and one existing Components calculator were also checked. Browser console error log was empty.
- Corrected the Homepage category links for unreleased Game Math, Crowdfunding, and Publishing workstations to the Tools hub rather than nonexistent fragment targets; the Components and Production cards retain their released-section anchors.

### Remaining issues

- The calculations intentionally use only creator-entered assumptions. Final supplier specifications, Incoterms, tax treatment, freight, QC results, and customer-service outcomes must be confirmed outside the tools.
- Production pages were browser-tested from the local static server before this commit. Direct custom-domain verification immediately after push is **not passed yet**: `https://tabletopmakerlab.com/tools/landed-cost-calculator.html` returned HTTP `404`, while the matching `raw.githubusercontent.com` `main` file returned HTTP `200`. The deployed `/tools/` response also reports the older `Last-Modified` time. Do not interpret this as a calculator fault or claim deployed Production rendering until Pages serves the new files. Re-run the direct deployed-domain browser and raw-response comparison after Pages publishes; do not rely on an old persistent browser document.

### Recommended next work

1. Perform the post-publish deployed-domain sweep for the five Production pages using fresh HTTP response bodies and desktop/mobile rendering.
2. Add substantive Production guides or reference material only where it can explain inputs, assumptions, and supplier questions without inventing market data.
3. Then choose the next cluster deliberately: Game Math, Crowdfunding, or Publishing; do not create thin calculators in bulk.

### Commit

- Pending Phase 3 Production calculator commit and push.

## 2026-07-23 - Phase 4 Crowdfunding calculator cluster

### Completed

- Added five static Crowdfunding tools: Backer Break-even Calculator, Pledge Tier Margin Calculator, Stretch Goal Cost Calculator, Add-on Profit Calculator, and Shipping Subsidy Calculator.
- Added `assets/js/crowdfunding-calculators.js` for independent live calculation, validation, Reset, Copy Results, and Print behavior; existing Components and Production scripts were not modified.
- Added a Crowdfunding section to the Tools hub and all five URLs to `sitemap.xml`.
- Every new page contains direct static `WebApplication` and `BreadcrumbList` JSON-LD, canonical, GA4, Open Graph, robots meta, favicon, and page-specific SEO content.

### Calculation methods

- Backer Break-even: divides fixed campaign costs by positive per-backer contribution margin after entered product, packaging, fulfillment, subsidy, other variable costs, and editable percentage fees. It explicitly warns when contribution is zero or negative.
- Pledge Tier Margin: compares three tiers by per-backer variable cost, fees, contribution, margin rate, expected-backers contribution, and highlights the highest margin rate.
- Stretch Goal Cost: keeps fixed tooling/other cost separate from per-backer incremental product, packaging, freight, fulfillment, reserve, and other cost; it reports current and expected-final scenarios without treating an unlock value as cost.
- Add-on Profit: separates unit contribution from one-time setup cost and reports net expected contribution and break-even units.
- Shipping Subsidy: calculates each region's actual shipping plus handling less shipping charged after entered fees, then reports weighted total subsidy across Domestic, Nearby International, and Rest of World inputs.

### Changed files

- `assets/js/crowdfunding-calculators.js`
- `tools/backer-break-even-calculator.html`
- `tools/pledge-tier-margin-calculator.html`
- `tools/stretch-goal-cost-calculator.html`
- `tools/add-on-profit-calculator.html`
- `tools/shipping-subsidy-calculator.html`
- `tools/index.html`, `sitemap.xml`, `handover.md`

### QA

- `crowdfunding-calculators.js` syntax, sitemap XML parsing, and `git diff --check` passed.
- Local browser checks confirmed Header/Footer, one H1, GA4, canonical, one static JSON-LD `@graph` with `WebApplication` and `BreadcrumbList`, finite results, and no horizontal overflow on all five tools.
- Changed-input / Reset checks passed: Break-even `544 → (changed) → 544`; Stretch Goal `$6,482.50 → $11,965.00 → $6,482.50`; Add-on `$8.40 → -$5.40 → $8.40`; Shipping Subsidy `$3.62 → -$3.01 → $3.62`. Tier ranking changed from `Core pledge` to `Deluxe pledge` when the Core price was reduced.
- Desktop `1440x1000` and mobile `390x844` checks passed for all five Crowdfunding tools and Tools hub: controls remained in bounds, no horizontal overflow, Header/Footer present. Homepage and an existing Production calculator were also rendered. Console error log was empty.
- Negative-input checks on every Crowdfunding tool showed the validation message and retained finite output without `NaN` or `Infinity`.

### Remaining issues

- As with Phase 3, the new pages were verified against the local static server only. The custom domain had not yet published the Phase 3 new files at the last direct HTTP check, so do not claim deployed Crowdfunding rendering or deployed static JSON-LD until fresh responses return these URLs.
- All fees, shipping, and costs are editable creator assumptions; no platform fee, tax, shipping rate, exchange rate, supplier quote, or outcome is predicted.

### Recommended next work

1. First verify that GitHub Pages has published the Phase 3 and Phase 4 new URLs through direct HTTP response checks, then perform a fresh deployed browser sweep.
2. Build substantive campaign economics guides/reference material only where it explains assumptions and questions to ask.
3. Choose the next cluster between Game Math and Publishing after deployed verification is closed.

### Commit

- Pending Phase 4 Crowdfunding calculator commit and push.

## 2026-07-23 - Phase 5 Publishing calculator cluster

### Completed

- Added seven working Publishing tools: Board Game Royalty, Royalty Method Comparison, Advance Recoupment, Licensing Deal Comparison, Publisher Profit per Copy, Direct vs Distribution Margin, and Convention Break-even.
- Added `assets/js/publishing-calculators.js` with live calculations, validation-safe numeric handling, Reset, Copy Results, and Print behavior.
- Updated the Tools hub, homepage Publishing entry points, footer workstation links, and `sitemap.xml`.
- Added page-specific SEO, GA4, canonical, Open Graph, static `WebApplication`, and `BreadcrumbList` JSON-LD to each calculator.

### Calculation methods

- Royalty tools preserve the distinction between MSRP, wholesale/selling price, net receipts, royalty base, earned royalty, recouped advance, and payable royalty.
- Deal comparison ranks entered expected compensation as advance plus royalty payable after recoupment; it does not judge contractual terms.
- Publisher/channel tools keep actual publisher revenue distinct from MSRP and use creator-entered costs and receipts.
- Convention break-even divides entered fixed event cost by contribution per sale and provides editable sales scenarios.

### QA

- `publishing-calculators.js` syntax and sitemap XML parsing passed; all seven pages contain H1, canonical, GA4, static JSON-LD, and BreadcrumbList.
- Browser interaction checks passed: net-receipts royalty `$0.70` per copy, advance recoupment `2,500` copies, direct contribution `$19.50`, and convention break-even `87` copies.
- Mobile `390x844` geometry checks passed for all seven Publishing pages: visible H1 and result panel, with no document horizontal overflow. Licensing comparison table was made responsive after its initial overflow check.

### Remaining issues

- Calculations are planning scenarios only. Actual royalty definitions, recoupment, licensing scope, channel terms, fees, taxes, and event outcomes must be confirmed with the relevant agreement or quote.

### Recommended next work

1. Verify the newly published URLs and static JSON-LD against fresh custom-domain response bodies after GitHub Pages propagation.
2. Add substantive Publishing guide/reference content only where it helps creators interpret their actual deal terms and inputs.

### Commit

- Pending Phase 5 Publishing calculator commit and push.

## 2026-07-23 - Phase 6 Game Math calculator cluster

### Completed

- Added nine static Game Math tools: Dice Probability, Dice Pool, Custom Dice, Exploding Dice, Reroll Probability, Card Draw, Opening Hand, Bag / Token Draw, and Expected Outcome / Expected Value.
- Added `assets/js/game-math-calculators.js` for live calculations, safe validation, Reset, Copy Results, Print, dynamic expected-outcome rows, and finite result handling.
- Added a Game Math section to the Tools hub, linked the homepage and footer, and added all nine pages to `sitemap.xml`.
- Every tool has page-specific canonical, GA4, Open Graph, static `WebApplication`, and `BreadcrumbList` JSON-LD.

### Calculation methods

- Dice totals use exact dynamic-programming outcome counts; success pools use binomial probabilities.
- Custom dice count repeated face entries as physical weighted faces. Card, opening-hand, and no-replacement bag draws use exact hypergeometric probabilities.
- Exploding dice exposes exact expected-value/extra-die treatment and explicitly labels its threshold result as a bounded simulation for safe unlimited-chain handling.
- Expected Outcome validates probability totals and shows expected value, spread, best/worst outcome, and weighted row contributions.

### QA

- JavaScript syntax, page SEO/schema essentials, and sitemap XML passed.
- Browser checks: 2d6 exact 7 = `16.67%`, default 40-card / 4-target / 7-card draw = `55.22%`, and default 50/50 expected outcome = `2`.
- Mobile `390x844` checks passed for all nine pages: H1 and results present, no document horizontal overflow.

### Remaining issues

- Exploding-die target chance is intentionally a labeled simulation; all other stated exact distributions use their appropriate exact model within input limits.

### Recommended next work

1. Verify newly published Game Math URLs and JSON-LD from fresh custom-domain response bodies after GitHub Pages propagation.
2. Add only substantive Game Math guides where they help designers interpret distributions and player-facing risk.

### Commit

- Pending Phase 6 Game Math calculator commit and push.


## 2026-07-23 - Phase 7 targeted reinforcement

### Candidate review

- Excluded Card Stack Thickness: duplicates Sleeved Card Stack Calculator.
- Excluded Box Fill Percentage: overlaps Box Size and Component Volume; adding it would split one physical-packout decision across thin pages.
- Excluded Fulfillment Reserve: overlaps Defect & Replacement Copy Reserve.
- Selected six independent tools: Print-and-Play Sheet, Board Fold Size, Component Weight, Insert Clearance, Inventory Runway & Reprint Point, and Campaign Profit Scenario.

### Completed

- Added the six selected static tools and shared reinforcement calculator script with live calculation, validation, Reset, Copy Results, and Print.
- Updated the Tools hub and sitemap. No unrelated guide/reference pages were created.
- Each new page includes direct SEO metadata, GA4, canonical, static WebApplication JSON-LD, and BreadcrumbList.

### Methods

- PnP sheet covers home-prototype layout rather than commercial imposition; board fold computes entered panel geometry; weight only totals creator-entered unit weights.
- Insert clearance tests three compartment axes; inventory combines runway and reorder point to avoid a duplicate reprint page; campaign profit combines explicitly entered campaign economics.

### QA

- JavaScript syntax, static SEO/schema essentials, sitemap XML, and diff whitespace checks passed.
- Browser calculation checks: PnP default yield `8` items per page; inventory runway `9.09 months`; campaign-profit scenario `$15,900.00`.
- Mobile `390x844` horizontal-overflow checks passed for all six new tools.


## 2026-07-23 - Phase 8 Guides and Reference cluster

### Completed

- Published 16 evergreen Guides/Reference pages: 5 physical/manufacturing reference pages and 11 creator guides across production, crowdfunding, and publishing.
- Replaced the two placeholder hubs with published resource cards, added all pages to sitemap and documented the learning library in llms.txt.
- Current-data pages cite official Kickstarter, Gamefound, and ICC sources and show a 2026-07-23 review date.

### Consolidation

- Card stock and sleeve fit are combined to avoid near-duplicate search intent; distribution and royalty models are combined, while publisher versus self-publishing remains a separate decision guide.
- No new calculators were added.

### QA

- Static validation passed for all 16 pages: H1, canonical, GA4, JSON-LD, BreadcrumbList, related-calculator links, sitemap XML, and whitespace checks.
- Browser rendering sweep remains pending; browser automation setup returned a script parse error before navigation, so it is not recorded as passed.

## 2026-07-23 - Phase 9 final QA

### Defect fixed

- Corrected the canonical URL, Open Graph URL, WebApplication URL, and final Breadcrumb item URL in four Phase 7 pages: Print-and-Play Sheet, Insert Clearance, Inventory Runway, and Campaign Profit Scenario. The page-generation call had used its description as the URL slug, creating malformed encoded canonical URLs.

### QA results

- Static audit: all 60 public HTML pages have one H1, title, meta description, and canonical; all JavaScript files pass Node syntax validation; `git diff --check` passes.
- Browser automation: the previous parse error was a malformed browser-control snippet, not a repository test or runtime failure. A fresh custom-domain browser document was used for the corrected direct sweep.
- Desktop browser sweep: 29 representative public pages across hubs, legal pages, calculator clusters, Guides, and Reference loaded with header, footer, a single H1, and no horizontal overflow.
- Mobile `390x844`: the same 29-page sweep passed with no horizontal overflow and all primary landmarks present.
- Calculator checks: 2d6 target 7 = `16.67%` (6/36); 40-card 4-target 7-card draw = `55.22%`; duplicate-face custom die result = `44.44%`; royalty, advance recoupment, campaign cost/profit, inventory trigger, PnP orientation/page yield, and insert fit/no-fit/reset all updated correctly. Default reference outputs included campaign profit `$15,900.00`, inventory runway `9.09 months`, and PnP yield `8`.

### Release status

- Published page count: 60 public HTML pages.
- Calculator count: 37.
- Guides + Reference count: 16.
- Browser status: pass (fresh-document desktop and mobile checks).
- Automated test status: no repository browser-test framework exists; direct browser QA now passes. The prior setup error is resolved.
- Deployment status: pass. After commit `ea623ee` reached `main`, cache-bypassed custom-domain requests returned HTTP 200 and the corrected canonical URL for all four repaired pages.
- Residual risk: low. No Phase 1 blocker remains.

## 2026-07-23 - Final UI / design polish

### Completed

- Added reusable `input-with-unit`, suffix, and prefix visual primitives without changing calculator input names, values, IDs, or JavaScript selectors.
- Moved explicit `%`, `mm`, `g`, `days`, and `months` units out of 12 calculator labels into non-wrapping input suffixes.
- Refined calculator panel proportions, form-grid spacing, label tracking, result-panel contrast, and Reset / Copy / Print grouping.
- Refined Tools, Guides, and Reference card grids with responsive `minmax()` sizing, calmer card-title scale, and consistent metadata/title/description rhythm.

### Validation

- All shared JavaScript files pass Node syntax checks and `git diff --check` passes.
- The UI-only update preserves the existing calculator names and calculation scripts; no formula, SEO, GA4, JSON-LD, sitemap, or URL change was made.

### Remaining QA

- Run the final deployed visual sweep at 1440, 1280, 1024, 768, and 390 after GitHub Pages propagation; this change is intentionally limited to presentation and explicit unit markup.

## 2026-07-23 - Post-deployment visual QA

### Findings and fix

- Fresh custom-domain checks at 1440, 1280, 1024, 768, and 390 confirmed the deployed calculator unit wrappers and responsive shared CSS.
- Repaired pre-existing malformed homepage arrow markup and three visible encoding artifacts in the Homepage, Guides hub, and Reference hub. The malformed homepage markup caused the only observed mobile horizontal overflow.

### QA

- A 90-render responsive sweep (18 representative pages × 5 breakpoints) found no suffix collision, offscreen result panel, clipped button, missing partial, or horizontal overflow after the homepage correction.
- Representative calculator outputs and existing selector-driven behavior remain unchanged; this fix does not modify calculator logic, identifiers, or SEO metadata.
- Final custom-domain cache-bypassed response checks returned HTTP 200 and showed the deployed unit wrapper markup.

### Release status

- Source-level Phase 1 work is complete. At the final check, the cache-bypassed custom domain still returned the prior homepage HTML, so recheck the deployed `a618b59` response before declaring operations monitoring active.

## 2026-07-23 - Tool-card containment repair

- Root cause: Tools hub rows used an internal label/title two-column layout inside a two-column list, allowing adjacent item content to appear visually connected.
- Rebuilt the shared layout in CSS as independent grid items: every tool row now stacks `LIVE TOOL`, title, and description within its own bordered card.
- Reduced Guide/Reference card titles to `24–28px` with `1.1` line-height; their grid changes from three to two columns at `1280px` and one column at `720px`.
- No calculator logic, inputs, URLs, or SEO metadata changed.

## 2026-07-23 - Footer final polish

- Replaced the malformed footer copyright bytes with the source-safe `&copy;` entity, rendering as `©` with the existing dynamic year.
- Adjusted only footer padding, footer-column rhythm, divider spacing, and bottom-row alignment. The bottom row remains horizontal on desktop and stacks naturally below `720px`.
- No header, body, card, calculator, SEO, analytics, schema, or route was changed.

## 2026-07-23 - Tools hub density pass

- Cause: the two-column Tools grid stretched every item in a row to its tallest neighbor, compounded by 22px card padding and an 18px gap.
- Tools-only CSS now uses `align-items:start` and `align-self:start`; cards remain `height:auto`, use 20px desktop / 18px mobile padding, and use a 16px desktop / 14px mobile gap.
- Applied uniformly to Game Math, Components, Production, Crowdfunding, and Publishing. No card title, underline, calculator, guide, reference, or footer rule changed.

## 2026-07-24 - Core/legal mobile layout and contact email

- Public contact email: `canghun13@naver.com`. Do not replace it with a placeholder or business-domain address in future edits.
- Updated the Contact page mailto/text and confirmed no `hello@tabletopmakerlab.com` remains in the repository.
- Added the Core/Legal-only `.core-page` mobile hero rules: H1 changes from the global 53px mobile value to a contained 44–52px range, with reduced hero and lead spacing.
- Contact dark section uses 22px mobile padding, a 30px heading, and email-safe wrapping. About and Privacy share the same core-page hero behavior.

## 2026-07-27 - Content-depth audit and remediation

### Starting state

- Started from `7838b09` on `main`; `origin/main` was identical (`0 ahead / 0 behind`) after a read-only fetch. The initial working tree had the preserved `guides/moq-explained.html` draft and new `tools/content_audit.py` audit utility.
- Verified 60 public HTML pages: 37 calculator pages, 11 Guides, 5 Reference pages, and 7 other public/hub/legal pages. The 37-calculator count is correct; it is the current `tools/*.html` count excluding `tools/index.html`, not a duplicate calculator or a sitemap error.

### Audit result and remediation

- Pre-remediation final review: 24 sufficient, 20 needing reinforcement, and 16 Thin Content pages. The Thin group was the 10 unexpanded Guides, five Reference articles, and the original MOQ guide; the reinforcement group was 15 short Game Math/practical calculators plus five Crowdfunding calculators.
- Post-remediation review: 60 sufficient, 0 needing reinforcement, and 0 Thin Content pages. Hub and legal pages were assessed for their stated navigational/legal purpose rather than article word count.
- Rewrote all 11 Guides and five Reference articles as topic-specific static content. The duplicate `Creator workflow`, `Common mistakes`, and generic `Limits` paragraphs were removed. Each resource now addresses its own decision, a practical example or comparison, partner/supplier questions, bounded limitations, and real related links. MOQ was retained and expanded as the quality reference.
- Added topic-specific static interpretation sections to 20 low-density calculators: all five Crowdfunding tools, Bag/Token Draw, Board Fold, Campaign Profit, Card Draw, Component Weight, Custom Dice, Dice Pool, Dice Probability, Expected Value, Exploding Dice, Insert Clearance, Inventory Runway, Opening Hand, Print-and-Play Sheet, and Reroll Probability.
- No URL, filename, input/result ID, JavaScript calculator connection, calculation formula, CSS design system, SEO metadata, sitemap entry, or analytics identifier was changed. No calculation defect was found or corrected.

### QA

- `tools/content_audit.py` now validates public-page title, description, canonical, one H1, duplicate IDs, static JSON-LD on article/calculator pages, calculator-script connection, internal targets, anchors, and partial-navigation-aware orphan detection. Final public-page issue count: 0.
- All shared JavaScript files passed Node syntax checks; `sitemap.xml` parsed; `git diff --check` passed. Contact email remains `canghun13@naver.com`.
- Browser QA used a local static server and fresh documents. All 36 changed content pages rendered at 1440px and 390px (72 renders) with Header/Footer, one H1, finite calculator output where applicable, and no horizontal overflow. Six representative changed page types also passed at 1280px and 768px (12 renders).
- All 37 calculators passed default-result smoke checks at 1024px: a calculator script loaded, at least one result existed, no `NaN`/`Infinity` was visible, and no horizontal overflow occurred. Browser console errors: 0; page errors: 0; local asset failures observed: 0.

### Remaining risk

- Content and calculations remain creator-entered planning material. Supplier terms, platform fees, taxes, contracts, freight, manufacturing tolerances, and delivery terms must be confirmed with the relevant official source or partner.
- This audit did not add speculative industry benchmarks. The seven existing core/hub/legal pages deliberately do not use JSON-LD; all 53 calculator and Guide/Reference article pages retain validated static structured data.

### Git

- Commit pending this audit/remediation record. Per user direction, do not push without explicit authorization.

## 2026-07-27 - Content-depth audit deployment confirmation

### Push and GitHub Pages

- Confirmed the local branch was `main`, clean, and one commit ahead of `origin/main` with no unexpected remote commit (`1 ahead / 0 behind`) after `git fetch origin`.
- Pushed the completed content-depth audit commit `a478c1b` (`Audit and enrich site content`) to `origin/main`. The post-push comparison was `0 ahead / 0 behind`.
- GitHub Pages is serving the new source. Cache-bypassed public HTTP responses for all 12 verification pages returned HTTP `200` from `GitHub.com` and exactly matched the corresponding `a478c1b` repository file after trailing newline normalization.
- This direct response comparison confirmed the newly added static content, including the MOQ decision section, quote-comparison checklist, card-size and punchboard reference guidance, and three calculator interpretation sections. It is response-body evidence, not a screen-cache assumption.

### Public-site browser QA

- Rendered 12 public pages at `1440x1000` and `390x844` (24 rendered checks): Home, Tools, MOQ guide, Quote Comparison Checklist guide, Card Sizes reference, Punchboard Tokens reference, Pledge Tier Margin calculator, Dice Probability calculator, Inventory Runway calculator, About, Contact, and Privacy.
- Every render had one H1, loaded Header and Footer partials, loaded shared CSS and `site.js`, showed the expected latest content marker, had no visible `.html\">` markup leak, and had no horizontal overflow or off-viewport visible content.
- The three checked calculators exposed their rendered result panels. The Contact page rendered `canghun13@naver.com`.
- Mobile navigation was tested directly at 390px: the single menu control changed to `aria-expanded="true"`, displayed all five navigation links without overflow, and its Tools link navigated successfully to `/tools/` with Header/Footer and one H1 intact.
- Browser console errors: `0`. No page errors were captured in the browser error log: `0`. Observed internal asset failures: `0`.
- Direct public HTTP checks also returned `200` for shared CSS, `site.js`, the three checked calculator scripts, Header/Footer partials, and the favicon.

### Final status

- Tabletop Maker Lab content-depth audit is fully deployed and publicly verified. No deployment or rendering blocker remains in this release scope.
- Remaining product risk is unchanged: planning tools and guides depend on creator-entered assumptions and must not replace supplier quotes, platform policies, contracts, or professional advice.

### Git

- `a478c1b` is the pushed content-depth audit commit. Commit and push this deployment-confirmation handover entry as the immediate follow-up record.

## 2026-07-29

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://kittylaunch.com에 등록 (내가 직접함)


## 2026-07-30

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://twelve.tools, https://findly.tools/에 등록 (내가 직접함)

## 2026-08-02 - Playtesting & Rulebook Validation validation and release

### Repository and protected-area check

- Started from `c727a29` (`Update handover.md`) on `main`; after connecting the initially empty local workspace to the specified repository, `origin/main` and local `HEAD` were identical (`0 ahead / 0 behind`).
- Confirmed the public-site baseline was 60 HTML pages: 37 calculator pages, 11 Guides, 5 Reference pages, and 7 common/hub/legal pages.
- Read the handover history and preserved the user-managed directory-badge area below the homepage Footer, including KittyLaunch, SellWithBoost, Twelve Tools, and Findly registrations. `index.html` was not modified.

### Search and candidate decision

- Searched: `board game playtest planner`, `board game playtesting checklist`, `blind playtest checklist board game`, `blind playtest readiness board game`, `board game playtest feedback form template`, `board game feedback form playtest`, `board game rulebook completeness checklist`, `rulebook checklist board game`, `board game player count testing matrix playtest`, `board game player count testing checklist`, `board game playtest issue tracker`, and `board game playtest session plan template`.
- Search intent showed repeated creator needs around structured session setup, blind testing, feedback, rulebook clarity, player-count coverage, and issue follow-up. Search results are dominated by guides/PDF templates and account-based platforms such as Boardssey, Playtest Exchange, Playtest Parlor, and form services; the direct no-account static-tool alternative was not found in the reviewed top results.
- Existing internal pages cover game math, components, production, crowdfunding, publishing, and supporting manufacturing content; none accepts the same inputs or produces playtest planning, packet-readiness, player-count coverage, rulebook-revision, or playtest-issue outputs.
- `PASS`: Playtest Session Planner, Player Count Test Matrix, Blind Playtest Readiness Checker, Rulebook Completeness Checker, Playtest Issue Log & Priority Tool.
- `MERGE / not released`: Playtest Feedback Form Generator. Free downloadable forms, Google/Form-builder templates, and account-based feedback tools are strong direct alternatives, so it was not added merely to fill a page count.
- Cluster decision: `PASS`. Five independent local tools, one Hub, one Guide, and one Reference page form an eight-page structure without an internal near-duplicate.

### Released structure and methods

- Hub: `/tools/playtesting-rulebook-validation.html`.
- Tools: `/tools/playtest-session-planner.html`, `/tools/player-count-test-matrix.html`, `/tools/blind-playtest-readiness-checker.html`, `/tools/rulebook-completeness-checker.html`, and `/tools/playtest-issue-log-priority-tool.html`.
- Guide: `/guides/board-game-playtest-plan.html`. Reference: `/reference/board-game-rulebook-sections.html`.
- Session Planner converts creator-entered objective, people, timing, rounds, observers, and instruction mode into an agenda, evidence prompts, and a close-out sequence.
- Player Count Matrix prioritizes a creator-entered player range around the target count, exposes untested counts, and labels low/high-count stress sessions. It does not claim balance from coverage.
- Blind Readiness separates missing packet elements (blockers) from revision items and states likely designer-intervention risk; it explicitly does not substitute for a blind test.
- Rulebook Completeness separates missing sections from ambiguity flags and sends the user to the narrowest appropriate blind-test step. A writer's clear mark is not presented as reader validation.
- Issue Log uses an explicit precedence rule: blocked progression or repeatable critical failure first, then severity, frequency, reproducibility, and impact. It provides a fix-and-retest sequence rather than a score alone.
- Sources consulted and dated at validation: [KIBAKO blind-playtest checklist](https://kibako.habitat-hub.com/en/guides/online-blind-playtest-checklist), [Boardssey playtest setup guide](https://learn.boardssey.com/en/articles/10693423-setting-up-your-first-playtest-how-to-gather-feedback), [BackerKit feedback-form guidance](https://www.backerkit.com/blog/playtest-feedback-form/), [Nerdlab feedback-form template](https://nerdlab-games.com/playtest-feedback-form-template/), and [Playtest Exchange](https://playtestexchange.com/). These sources informed workflow context only; no external rates, benchmarks, or scoring claims were added.

### Changed files

- Added `assets/js/playtesting-calculators.js` and `assets/css/playtesting.css`.
- Added the eight released Hub, Tool, Guide, and Reference pages listed above.
- Updated `tools/index.html`, `guides/index.html`, `reference/index.html`, and `sitemap.xml` for the new information architecture.
- Added this handover record. The protected homepage badge area was not touched.

### QA

- `tools/content_audit.py` passed across 68 public pages: title, description, canonical, one H1, duplicate IDs, static JSON-LD where required, calculator-script links, internal targets, anchors, and orphan detection. Reported issue count: 0.
- All shared JavaScript files, including `playtesting-calculators.js`, passed Node syntax parsing. `sitemap.xml` parsed. `git diff --check` passed.
- Local HTTP browser QA completed 80 renders: all eight released pages plus eight representative existing page types at 1440px, 1280px, 1024px, 768px, and 390px. Each had one H1, Header/Footer partials, no control crossing the viewport, no horizontal overflow, and no visible `NaN`/`Infinity`.
- New-tool interaction checks passed: normal and edge session planning; player-range clamp and coverage output; blind-test blocker path; rulebook missing-section path; issue add/remove; reset; copy; and printable controls present. Browser console errors: 0. Page errors and observed local asset failures: 0.
- Existing calculator assurance in this pass: the full audit verified all calculator script connections and one representative existing calculator (Board Game Box Size Estimator) passed the complete five-viewport rendering sweep. The 37-calculator default-result browser smoke suite should be rerun before a later shared-calculator-script release.

### Release status

- Source validation and local browser QA are complete. Commit, push, GitHub Pages propagation, and public-domain verification remain to be recorded below after the release command succeeds.
- Remaining risk: these are creator-entered planning aids. They do not run or observe real playtests, prove player enjoyment, certify a rulebook, or replace fresh testers and physical prototype checks.

## 2026-08-02 - Playtesting & Rulebook Validation deployment confirmation

- Pushed `a21b515` (`Add playtesting validation tools`) to `origin/main`; local `HEAD` and `origin/main` were identical (`0 ahead / 0 behind`) immediately after the push.
- GitHub Pages initially served the preceding build: the root returned `200` but the new Hub route returned `404`. After propagation, the cache-bypassed Hub returned `200` from `GitHub.com` with both `Playtesting &amp; Rulebook Validation` and `Playtest Session Planner` present.
- Public HTTP verification then returned `200` and expected current-page content for all eight released Hub/Tool/Guide/Reference pages and the representative existing Board Game Box Size Estimator at `https://tabletopmakerlab.com/`.
- Local browser rendering and interaction QA remains the visual/functional verification source for this release; public HTTP verification confirms the deployed response body rather than replacing that render check.
- Commit and push this deployment-confirmation record as the final follow-up handover entry.

## 2026-08-02 - Existing Calculator full runtime smoke completion

### Scope

- Started from `8d3cd76` (`Document playtesting tools deployment`) on clean `main`; `origin/main` was identical before the run.
- Confirmed the 37 existing Calculators from the Tools directory, Tools hub, sitemap, and prior handover count. Excluded the five new Playtesting Tools (`playtest-session-planner`, `player-count-test-matrix`, `blind-playtest-readiness-checker`, `rulebook-completeness-checker`, and `playtest-issue-log-priority-tool`) plus the new Hub, Guide, Reference, and all non-calculator pages.
- Tested URLs: `/tools/add-on-profit-calculator.html`, `/tools/advance-recoupment-calculator.html`, `/tools/backer-break-even-calculator.html`, `/tools/bag-token-draw-probability-calculator.html`, `/tools/board-fold-size-calculator.html`, `/tools/board-game-box-size-estimator.html`, `/tools/board-game-royalty-calculator.html`, `/tools/campaign-profit-scenario-calculator.html`, `/tools/card-draw-probability-calculator.html`, `/tools/cards-per-sheet-calculator.html`, `/tools/component-volume-calculator.html`, `/tools/component-weight-estimator.html`, `/tools/convention-break-even-calculator.html`, `/tools/custom-dice-probability-calculator.html`, `/tools/defect-replacement-copy-reserve-calculator.html`, `/tools/dice-pool-probability-calculator.html`, `/tools/dice-probability-calculator.html`, `/tools/direct-vs-distribution-margin-calculator.html`, `/tools/expected-value-calculator.html`, `/tools/exploding-dice-calculator.html`, `/tools/freight-cost-per-game-calculator.html`, `/tools/insert-clearance-calculator.html`, `/tools/inventory-runway-calculator.html`, `/tools/landed-cost-calculator.html`, `/tools/licensing-deal-comparison.html`, `/tools/manufacturer-quote-comparison.html`, `/tools/opening-hand-probability-calculator.html`, `/tools/pledge-tier-margin-calculator.html`, `/tools/print-and-play-sheet-calculator.html`, `/tools/production-overage-calculator.html`, `/tools/publisher-profit-per-copy-calculator.html`, `/tools/punchboard-token-yield-calculator.html`, `/tools/reroll-probability-calculator.html`, `/tools/royalty-method-comparison.html`, `/tools/shipping-subsidy-calculator.html`, `/tools/sleeved-card-stack-calculator.html`, and `/tools/stretch-goal-cost-calculator.html`.

### Runtime method and result

- Used a local HTTP server and an actual Chromium-based browser session. Each page was loaded individually, waited for Header/Footer partial completion, confirmed a connected calculator JavaScript asset and a non-empty default result, changed the first enabled numeric input to a valid adjacent value, confirmed a finite non-empty recalculated result, and ran Reset before confirming a finite non-empty restored result.
- Scenario count: 111 calculator interactions (37 default-result checks, 37 changed-input recalculations, 37 Reset checks), plus 37 page-load/script/result checks and per-page console inspection.
- Passed: 37/37. Initial failures: 0. Failures after retest: 0. No calculator, HTML, JavaScript, CSS, or formula change was required.
- `NaN`: 0. `Infinity`: 0. `undefined` result text: 0. Blank required result: 0. Console errors: 0. Page errors: 0. Observed internal asset failures: 0.
- Public-domain regression: cache-bypassed runtime smoke also passed for five representative existing Calculator types: Dice Probability, Board Game Box Size Estimator, Landed Cost, Pledge Tier Margin, and Board Game Royalty. Each loaded the deployed calculator script, produced a finite default result, recalculated after input change, and Reset successfully.

### Boundaries and remaining risk

- No shared Calculator CSS/JS, Header/Footer, homepage, or protected homepage badge area was changed; no extra 68-page responsive sweep was needed.
- Remaining risk is product-domain only: creator-entered assumptions and formulas remain planning aids, not supplier quotes, platform policies, contracts, or real-world test results.
- Commit and push this full-runtime-smoke record, then confirm `origin/main` alignment and GitHub Pages response status.

## 2026-08-02 - Existing Calculator runtime smoke deployment confirmation

- Pushed runtime-smoke result commit `a26e625` (`Complete calculator runtime smoke tests`) to `origin/main`; the post-push comparison was `0 ahead / 0 behind`.
- The final code-bearing Calculator release remains unchanged by this documentation-only follow-up. GitHub Pages public verification returned HTTP `200` from `GitHub.com` with expected current content for Dice Probability, Board Game Box Size Estimator, Landed Cost, Pledge Tier Margin, and Board Game Royalty.
- Those five deployed pages had already completed actual browser load, default-result, changed-input recalculation, and Reset runtime checks in this run. No deployment or Calculator regression was observed.

## 2026-08-06

- 메인 페이지 푸터 아래의 디렉토리 뱃지 영역은 사용자가 직접 관리하는 영역이므로 수정·삭제·리팩터링하지 않는다.- https://launchbuff.com/, https://boostdomainrating.com/ 에 등록 (내가 직접함)
## 2026-08-08 - New domain opportunity gate (NO-GO)

### Starting state

- Start commit: `7838b09`; repository root and `origin` both point to `https://github.com/canghun13/tabletopmakerlab.git`; branch: `main`; local HEAD matched `origin/main` before this review.
- Existing public scope: 60 pages, 37 calculators, and 16 Guides/Reference pages. This review did not modify any user-managed backlink, badge, or footer-placement area.

### Candidates researched

| Candidate | Need signal | Direct competition / overlap | Decision |
| --- | --- | --- | --- |
| Playtest feedback analysis | Survey templates and playtest platforms show persistent demand for structured feedback. | Existing Playtesting & Rulebook Validation scope is already the designated cluster; Boardssey also supplies form and result workflows. | NO-GO: duplicate scope. |
| Tabletop accessibility checks | Accessibility checklists and color-vision testing are recurring creator concerns. | Boardssey provides an image-upload color-blindness simulator; a meaningful equivalent needs image processing rather than a small static calculator. | HOLD: not suitable for this static, no-upload architecture today. |
| Board-game localization planning | Board-game localization specialists emphasize word count, languages, DTP, glossary, and LQA planning. | The Geeky Pen offers a quote calculator; Wordarch offers a localization calculation spreadsheet; broad game-localization calculators already cover cost/time. | NO-GO: a generic estimator would not be distinct enough. |
| Product safety / compliance | Creators need compliance information before manufacture. | Requirements are jurisdiction- and product-specific, with high legal/safety risk; a static checklist could be misleading. | NO-GO: needs authoritative, maintained legal review. |

### Sources and reasoning

- Jotform and SuperSurvey expose generic playtest-feedback templates, while Boardssey documents dedicated feedback collection and review workflows (researched 2026-08-08).
- Boardssey documents an image-upload color-blindness simulator; BoardGames.News publishes an accessibility checklist. The best user value needs visual asset analysis, which this static site intentionally does not accept or upload.
- The Geeky Pen publishes a board-game localization quote calculator; Wordarch offers a localization calculation spreadsheet; Alconost and Glodom describe the broader localization workflow. These validate the need but also show an existing tool/service market rather than a clear unserved static-tool gap.

### Outcome

- GO: none. HOLD: accessibility asset review. NO-GO: playtest feedback, localization estimator, and safety/compliance.
- No new Hub, Tool, Guide, Reference, URL, SEO metadata, JavaScript, calculator logic, sitemap entry, or user-managed area was created or changed.
- Residual risk: low. Revisit only if an upload-free, decision-changing tabletop accessibility workflow is identified with distinct creator demand.

## 2026-08-10 - Print binding and mobile Footer browser QA

### Scope and fixes

- Started from `69609fd`; preserved and completed the six pre-existing calculator metadata corrections: Board Fold Size, Campaign Profit Scenario, Component Weight, Insert Clearance, Inventory Runway & Reprint Point, and Print-and-Play Sheet. Their public titles, H1s, canonical URLs, OG URLs, and JSON-LD URLs remain page-specific; the two prior malformed Board Fold/Component Weight URL cases are corrected.
- Reproduced the Print defect as an event-listener receiver issue: passing the browser `print` function directly to `addEventListener` invokes it with the button rather than the Window receiver, producing `Illegal invocation` in affected Chromium contexts.
- Updated all seven shared calculator script families (`calculators`, `game-math`, `production`, `crowdfunding`, `publishing`, `reinforcement`, and `playtesting`) so every `.print` handler calls `window.print()` inside an arrow callback. No calculator formulas or UI content changed.
- Added a mobile-only (`max-width:720px`) footer rule: `.footer-top .brand` becomes a block and gains the existing-scale 12px bottom gap. Desktop footer layout and the user-managed homepage badge/backlink area were not changed.

### Verification

- Static QA: `tools/content_audit.py` (68 public pages, zero reported issues), all shared JavaScript syntax checks, sitemap XML parse, and `git diff --check` passed.
- Public-browser QA before the final all-script normalization: 42/42 Print pages were loaded and Print controls clicked at 390px; no observed `Illegal invocation`, console errors, page errors, overflow, `NaN`, or `Infinity`. Six corrected calculators additionally passed 1440px, 1024px, 768px, and 390px layout/control checks (24/24); all six H1s wrap cleanly at 390px.
- Footer QA passed on Home, Tools, a Guide, a Reference, the Playtesting Hub, and a Playtesting Tool at 390px and 768px, plus Home desktop 1440px. At 390px the measured logo-to-tagline gap was 12px on all six pages; mobile navigation opened normally and no horizontal overflow occurred. The desktop footer retained its row layout.
- The initial code commit was `6d6549e` (`Fix calculator print binding and mobile footer spacing`). The complete all-script Print fix was pushed as `5d0a757` (`Bind all calculator print actions to window`). GitHub Pages propagation should be reconfirmed from the public script responses before any later unrelated release; no feature work remains in this scope.

## 2026-08-10 - New search-cluster opportunity gate (NO-GO)

- Start commit: `2b9e988`; `main` was clean and matched `origin/main`. This was a targeted discovery pass only: no whole-site audit, content refresh, or change to the user-managed homepage badge/backlink area.
- Reviewed prior rejected/held scope first (playtest feedback, accessibility, localization, compliance) and did not reopen it without new evidence.
- Candidate: **Crowdfunding fulfillment and carton planning**. Need signal is clear: current fulfillment guidance repeatedly calls out packed dimensions, actual versus dimensional weight, add-ons, outer cartons, void fill, and pledge shipping. It fails GO because Hero Time, PledgeBox, eFulfillment Service, PackCalc, and fulfillment providers already expose direct calculators or integrated quote tools, while Tabletop Maker Lab already covers Box Size, Component Weight, Freight Cost, Landed Cost, Shipping Subsidy, and replacement reserves. Adding four tools would fragment an existing Production/Crowdfunding workflow rather than create a distinct cluster.
- Candidate: **Publisher pitch readiness and submission operations**. Publisher submission pages demonstrate a real preparation need, but Tabletop Publishers, PITCH2TABLE, Pitch.Games, and Pubblo make the valuable part dependent on current publisher availability, matching, outreach tracking, and account-backed data. A static readiness score would duplicate the existing Playtesting/Rulebook validation work and cannot safely represent live submission rules. REJECT.
- Candidate: **Convention sales operations**. There is a real event-planning problem, but a direct no-sign-up convention-profit tool already exists and Tabletop Maker Lab already has Convention Break-even. Inventory, staffing, and point-of-sale extensions do not form a sufficiently distinct low-competition long-tail cluster. REJECT.
- Candidate: **Manufacturing timeline and approval gates**. Manufacturer documentation confirms that pre-production, samples, production, assembly, and shipping affect delivery timing, but lead times, approvals, and capacity are supplier- and route-specific. Search intent is largely guide-led, not a repeat-use calculator cluster with four independent, evidence-stable tools. HOLD, not suitable for a static release now.
- Decision: **NO-GO**. No Hub, Tool, Guide, Reference, public URL, sitemap, metadata, JavaScript, or calculator change was added; public page change count: 0. Remaining opportunity risk is low: revisit only with evidence of an upload-free, stable-input decision workflow that has four independent tools and does not overlap the existing Production/Crowdfunding/Pitch-validation coverage.

## 2026-08-11 - Fresh problem-space opportunity gate (NO-GO)

### Starting state and exclusions

- Start commit: `ac7172a`; repository root, local `main`, `origin/main`, and live `refs/heads/main` matched, with a clean working tree.
- Reviewed the current cluster map and the immediately prior gates before research. Did not recycle previously evaluated Fulfillment/carton planning, Publisher pitch workflow, Convention operations, Manufacturing timeline, accessibility, localization, safety, or regulatory candidates.
- Initial discovery covered eight different creator problems: prototype cutting/layout, component assembly labor, retail wholesale ordering, card collation, physical table footprint, setup/teardown, prototype material choice, and dielines/prepress.

### Shortlist comparison

| Candidate | Need / evidence | SERP and long-tail result | Tool-depth / overlap gate | Decision |
| --- | --- | --- | --- | --- |
| Prototype cutting and physical assembly | Creator discussions repeatedly describe cutting large card/token batches as a real prototyping bottleneck; manufacturer quote guidance confirms every component affects assembly and packaging. | Boardssey offers a dieline generator; Reamly offers in-browser token-sheet output. Long-tail variants depend on the user's cutter, material, and artwork, often requiring an export workflow this static site does not provide. | A cut-time estimate, sheet yield, and token layout would repeat existing Cards per Sheet/Punchboard Yield/Print-and-Play tools; four independent decision tools do not remain. | REJECT |
| Retail wholesale readiness | Retailers face order, case-pack, reorder, and margin decisions; this is a real workflow. | Generic retail reorder, markup, MOQ, and wholesale calculators are well served. The tabletop-specific results are supplier/order pages rather than an unserved creator workflow. | Existing publishing economics already covers margin, direct-vs-distribution, inventory runway, royalties, and per-copy profit. A distinct cluster would be mostly label changes around the same pricing decision. | REJECT |
| Card collation and set construction | Card designers need composition and distribution planning, and dedicated TCG set-skeleton tools exist. | Search is dominated by game-specific set builders and general player/dealing tools; no strong evergreen board-game-creator long-tail was found. | Rarity/count allocation, draw odds, and player distribution overlap the existing Game Math probability family. Four independent tools cannot be defined without turning one distribution formula into renamed variants. | REJECT |
| Physical play-surface and setup footprint | Community and current guides repeatedly flag table area, player zones, large footprints, and setup duration. | Dedicated table-size, shelf-fit, and play-time calculators already cover the consumer choice intent. A designer-tailored long-tail exists in principle but lacks a clearly separate search result space. | Table fit, player zones, reach clearance, and setup time are one geometry/planning workflow; splitting them into four pages would be artificial and would shift the site toward a player-site rather than a creator workbench. | HOLD |

### Decision

- **NO-GO.** No candidate passed all required gates: demonstrated recurring creator need, a practical long-tail SERP opening, at least four genuinely independent repeat-use static tools, non-overlap with current tools, and a creator-workbench fit.
- Closest candidate: physical play-surface and setup footprint. It fails the independent-tool and brand-positioning gates, not merely because generic competition exists. Revisit only if evidence identifies four separate prototype-design decisions (rather than player table-buying questions) with stable measured inputs.
- New production pages: `0`. No Hub, Tool, Guide, Reference, public URL, sitemap, metadata, JavaScript, CSS, homepage, Header/Footer, or user-managed badge/backlink change was made.
- Research references checked 2026-08-11: Boardssey Dieline Generator, Reamly Punchboard Token Sheet, Hero Time quote-request checklist, Iron & Blossom retail reorder calculator, Calcrux wholesale pricing calculator, MTG Set Skeleton Builder, Board Game Serial play-time estimator, Board Game Storage Lab shelf-fit calculator, Turn Order table guide, and current creator discussions on prototype cutting and setup time.

## 2026-08-13 - Tool print-document UX stabilization

### Scope and root cause

- Started from clean main at d542668; no calculator formula, tool content, navigation, footer, badge, backlink, or SEO change was made.
- Print support exists on 42 Tools. The shared calculator families already called window.print(), but the site had no shared print-document treatment: native printing exposed interactive fields, select arrows, Reset, and other control chrome instead of a readable decision record.

### Changes

- assets/js/site.js now builds a print-only summary from the live form state at startup, Print-button capture, and beforeprint. It writes values with DOM text nodes (not interpolated HTML), includes label + current value, selected option text, checkbox state, selected radios, text values, and dynamically added inputs.
- assets/css/calculators.css hides interactive application chrome only in print and presents the Tool name, lede, input conditions, and existing result panel as a compact document. Header/Footer, navigation, buttons, original form panels, input/select chrome, and action UI are excluded from print.
- Real public-browser testing found the initial generic .print-summary selector lost to an existing more-specific calculator-section rule, exposing the summary on screen. The final .calc-shell > .print-summary selector fixes this; normal-screen summaries are hidden.
- The 42 Print Tools use versioned common JS and calculator CSS references so a deployed Print fix is not masked by a previously cached shared asset. tools/content_audit.py now strips query strings before resolving local link targets, preserving meaningful broken-link checks for those valid asset URLs.

### Verification

- Static QA: all assets/js/*.js syntax checks passed; tools/content_audit.py reported no broken targets, anchors, duplicate IDs, missing required metadata, or invalid JSON-LD; git diff --check passed.
- Public deployment: GitHub Pages workflow run 31677577390 completed successfully for final commit b60b8d7. The live Opening Hand response includes both /assets/js/site.js?v=print-20260813 and /assets/css/calculators.css?v=print-20260813b.
- Public Chromium Print regression: 42/42 Print buttons were executed in fresh browser pages. Each check changed a current numeric/text value where available, selected the final select option where present, confirmed a non-empty result panel, and confirmed the generated summary contains Input conditions with no input/select/textarea/button controls. Header/Footer loaded and no normal-screen horizontal overflow was observed at the available browser width. One Royalty Method Comparison first-field attempt was reset by its existing MSRP synchronization; a separate a-rate=6 retest confirmed the current value in its Print summary.
- Separate control checks passed for the two checkbox Tools (Board Game Box Size and Print-and-Play Sheet) and the dynamic Add Issue row in Playtest Issue Log. No radio controls exist in the current Print Tool set.
- Browser console review: 54 checked public tabs, 0 tabs with error-level console messages.

### Explicit verification limitation / next step

- The available in-app Chromium browser executed the actual Print controls but does not surface a native Print-preview window to automation. Its documented viewport override also remained at innerWidth=1280 when set to 390/768/1024/1440, and no Chrome-extension connection was available. Therefore, native preview visual inspection and exact 390/768/1024/1440 responsive checks are **not recorded as passed**.
- Recommended next step: in a connected desktop Chrome session, inspect the native Print preview for Opening Hand, Manufacturer Quote Comparison, and Playtest Issue Log at the requested widths; confirm each printed page has no controls, no horizontal clipping, and no unwanted extra page. No new Tool or calculator work is recommended until that final visual-only check is available.

### Commits and deployment

- 36d3e0f Improve calculator print summaries
- d117049 Version print tool scripts for cache refresh
- b60b8d7 Keep print summaries off screen
- Final local HEAD and origin/main matched after push. The user-managed homepage badge/backlink area remains untouched.

## 2026-08-13 - Workflow tool-cluster discovery gate (BING CHECK NEEDED)

### Starting state and exclusions

- Start commit: `29c1460`; after a clean `git fetch` and `git pull --ff-only`, local `main`, `origin/main`, and live `refs/heads/main` matched. The initial working tree was clean.
- Reviewed the current 68-page structure and the Playtesting & Rulebook Validation release before research. The user-managed homepage badge/backlink area was not modified.
- Did not recycle fulfillment/carton planning, publisher pitch, convention operations, manufacturing timeline, prototype cutting, assembly labor, retail/wholesale readiness, card collation, play-surface/setup footprint, setup/teardown, prototype materials, dieline/prepress, accessibility, localization, safety, or regulatory work.

### Discovery breadth

- Explored 12 new creator workflow areas: card/component CSV schema integrity; unique-ID and cross-reference integrity; component-manifest reconciliation; version diff/change notes; base-game/expansion compatibility; campaign/scenario dependency validation; constrained setup randomization; manufacturing defect-inspection planning; prototype-kit completeness; rulebook-to-component terminology cross-checking; reviewer/demo-copy dispatch operations; and structured game-state test-case generation.
- Repeated workflow evidence was strongest around spreadsheet-backed card/component data. Creator discussions describe spreadsheets as the source of truth, use them to find duplicates and track changes, and report merge mistakes, broken formulas, encoding problems, and manual source/layout drift. Component.Studio, Chitmunk/ShuffleKit, nanDECK, and similar products validate the spreadsheet-to-component creation market, but the reviewed SERPs emphasize design, merge, rendering, playtesting, and export rather than a small standalone local validator/release-QA workbench.
- Manufacturer documentation confirms a separate QA workflow around controlled specification sheets, approved samples, component counts, defect quantities, pre-shipment inspection, and current-version checks. The workflow is real, but a general tool must not invent AQL thresholds or replace a supplier/inspector's sampling plan.
- Scenario/campaign searches found spreadsheet-driven generators and mature narrative graph editors such as Branchy, Arcweave, Story Synth, and game-specific scenario builders. They validate structural graph problems but make a tabletop-specific static-tool gap less clear.

### Shortlist

| Cluster / workflow | Target user and actual problem | Demand / SERP competition | Long-tail gap and independent tools | Existing overlap / implementation | Decision |
| --- | --- | --- | --- | --- | --- |
| Game Data Integrity & Release QA | Designers/publishers maintaining card, token, component, and scenario data in CSV need to catch broken rows and understand exactly what changed before a prototype or production handoff. | Strong spreadsheet workflow evidence; Component.Studio, Chitmunk/ShuffleKit, and nanDECK serve creation/rendering. Generic CSV validators and spreadsheet diff tools exist, but no strong standalone tabletop-focused validator appeared in reviewed top results. | Six natural tools: CSV Schema Validator (validator), ID & Reference Integrity Checker (checker), Component Manifest Reconciler (checker), Version Diff & Release Notes Generator (generator), Expansion Compatibility Validator (validator), and Deck/Set Composition Rules Checker (validator). | Distinct from probability, component-sizing, production-cost, and playtest-readiness tools. Browser-local CSV processing is stable and privacy-preserving. Maintenance risk is low if rules are user-defined. | **HOLD — Bing demand comparison needed** |
| Board Game Manufacturing Inspection Workbench | Indie publishers need to turn a current component spec and approved sample into repeatable inspection records without losing defect locations or version context. | Eastar and other manufacturer/inspection pages show component, in-process, first-production, and pre-shipment checks. SERPs are service/document-led rather than tool-led. | Five possible tools: user-defined Inspection Plan Builder, Random Sample Selector, Component Count Reconciler, Defect Tally Analyzer, and Approved-Sample Comparison Log. | Some adjacency to Production tools, but the final decision is conformity/acceptance rather than cost. Safe only with user-entered acceptance rules and explicit non-certification language. | **HOLD — Bing demand and risk check needed** |
| Campaign & Scenario Structure QA | Campaign-game designers need to find unreachable scenarios, missing prerequisites, dead ends, component conflicts, and incomplete setup manifests. | Real graph/reference problems appear in narrative-design workflows; Branchy, Arcweave, Story Synth, Danu, and game-specific editors are capable competitors. | Five possible tools: Dependency Graph Validator, Reachability/Dead-End Checker, Unlock Conflict Checker, Scenario Component Availability Checker, and Setup Manifest Generator/Visualizer. | No direct internal duplicate, but creator search intent may resolve to video-game narrative tools or game-specific editors. Static JSON/CSV processing is feasible. | **HOLD — Bing demand comparison needed** |
| Constrained Setup & Test-Case Generation | Designers want reproducible randomized setups that obey entered constraints and expose coverage across repeated tests. | Boardssey offers variable distribution; many strong game-specific balanced-map/setup generators exist. Generic demand often shifts toward players or RPG prompt generation. | Four possible tools exist, but Seeded Setup Generator, Role/Objective Distributor, Constraint Coverage Checker, and Batch Test-Case Generator depend heavily on each game's custom semantics. | Risks becoming an abstract framework with weak immediate value or a player-site utility; some overlap with Game Math and Playtesting. | **REJECT** |
| Reviewer & Demo-Copy Operations | Small publishers track who receives a copy, what is packed, deadlines, and follow-up status in spreadsheets. | Reviewer lists and publisher policies confirm the workflow, but SERPs do not show strong tool intent; useful matching depends on current contacts, audience data, shipping, and CRM state. | Copy Allocation Planner, Kit Manifest Generator, Contact Dedupe, and Follow-up Schedule can be named, but only the manifest is a strong standalone utility. | Would drift toward account-backed outreach/CRM or reuse recently rejected publisher-pitch and fulfillment scope. | **REJECT** |

### Best candidate and Bing gate

- Best candidate: **Game Data Integrity & Release QA**.
- Demand: the underlying workflow is clearly recurring. Spreadsheet-backed card/component data, repeated exports, duplicate detection, source-of-truth maintenance, and version changes appear across creator discussions and current commercial tools.
- SERP gap: reviewed direct competitors primarily create/render components or compare generic spreadsheets. A free, no-account, browser-local tabletop validator with row/column issue locations, user-defined rules, cross-file reference checks, and release-oriented outputs was not found.
- Uncertainty: explicit search demand for `board game card data validator`, `component manifest checker`, and related validator/diff terms is not strong enough in ordinary SERPs to choose confidently between this cluster, manufacturing inspection QA, and scenario structure QA.
- Bing needed: **YES**. Use recommended-keyword, ad-impression, and trend data only as relative signals and query-discovery aids, not as exact organic search volume.
- Final decision for this pass: **BING CHECK NEEDED**. Production pages added: `0`.

### Bing Keyword Research input set

Candidate A — Game Data Integrity & Release QA:

1. `board game card data validator`
2. `card game spreadsheet checker`
3. `board game CSV validator`
4. `card database duplicate checker`
5. `board game component manifest checker`
6. `board game component list validator`
7. `card game CSV schema checker`
8. `compare board game card spreadsheet versions`
9. `board game card version diff tool`
10. `board game expansion compatibility checker`
11. `validate card IDs and references CSV`
12. `deck composition rules checker for game designers`

Candidate B — Manufacturing Inspection Workbench:

1. `board game quality control checklist`
2. `board game manufacturing inspection checklist`
3. `board game component count checker`
4. `board game pre shipment inspection tool`
5. `board game defect inspection report template`
6. `board game production sample checklist`
7. `board game component inspection plan`
8. `board game quality assurance plan template`
9. `board game missing component inspection`
10. `board game approved sample comparison checklist`

Candidate C — Campaign & Scenario Structure QA:

1. `board game scenario validator`
2. `board game campaign editor tool`
3. `board game scenario dependency graph`
4. `campaign board game scenario planner`
5. `board game campaign flowchart maker`
6. `board game scenario generator spreadsheet`
7. `board game scenario prerequisite checker`
8. `board game campaign dead end checker`
9. `board game scenario component list generator`
10. `tabletop campaign branching tool`

### Research references checked

- Creator/data workflows: current Chitmunk/ShuffleKit CSV workflow and export pages; Component.Studio dataset and pricing documentation; nanDECK features and creator support discussions; current tabletop-design community discussions about spreadsheet source-of-truth, duplicates, encoding, merge mistakes, and version control.
- Manufacturing QA: Eastar Board Game quality-control process and current board-game component-count/inspection guidance. These were used to establish workflow stages, not to copy proprietary acceptance rules or invent universal thresholds.
- Scenario tooling: Branchy, Arcweave, Story Synth, Danu Scenario Generator, and current game-specific scenario/setup generators.
- Previous rejected candidates reused: **NO**.

## 2026-08-13 - Game Data Integrity & Release QA cluster (GO and shipped)

### Decision and evidence

- Resumed from clean `main` at `06ff88b`; the implementation commit is `d733ec1` (`Add game data integrity QA tools`). The user-managed homepage badge/backlink area was not opened or changed.
- **GO:** spreadsheet-backed tabletop data is a recurring creator workflow, not a one-off content topic. Current creator discussions describe spreadsheets/CSV as the source of truth, stable IDs, duplicate detection, version history, patch notes, and manual drift between data and production files.
- Direct tabletop competitors checked: Chitmunk (spreadsheet-to-deck design/export and export validation), nanDECK (spreadsheet-linked rendering/printing), Dextrous (Google Sheets data binding), and Component Studio. These products validate the workflow but concentrate on design, merge, rendering, or export rather than a standalone release-integrity workbench.
- Generic competitors checked: DataDoctor, CSV Workbench, FileDiffs, BeanToolBox's CSV foreign-key checker, and DiffQuery. They cover generic schema, diff, or key checks, but not the combined tabletop handoff sequence or release-oriented output.
- The cluster passed the independence gate because each page answers a different release decision: source structure, cross-file references, physical manifest agreement, field-level version change, expansion dependency/replacement compatibility, and creator-defined deck/set constraints.
- Bing returned `NoDataFound` and was not used as a gate, per the request. The decision rests on observable workflow demand, SERP competition, practical static implementation, and internal non-overlap.

### Released scope

- Hub: `/tools/game-data-integrity-release-qa.html`.
- Tools: `/tools/board-game-csv-schema-validator.html`, `/tools/game-data-reference-integrity-checker.html`, `/tools/component-manifest-reconciler.html`, `/tools/board-game-version-diff-generator.html`, `/tools/expansion-compatibility-validator.html`, and `/tools/deck-set-composition-rules-checker.html`.
- Added browser-local CSV parsing and report utilities in `assets/js/data-integrity-calculators.js` plus cluster-specific responsive/report styling in `assets/css/data-integrity.css`.
- Updated the Tools index and sitemap only. No Guide or Reference page was required because every tool includes its own operational explanation, limits, and related-check path.
- All rules that could vary by game are creator-entered. Passing results explicitly do not claim balance, completeness, supplier approval, certification, or legal compliance. Files remain local to the browser tab.

### QA completed

- Static: JavaScript syntax, sitemap XML parse, `git diff --check`, and `tools/content_audit.py` passed; the audit covers 75 public pages with no reported issues.
- Parser: validated UTF-8 and BOM-marked UTF-16LE, CRLF/LF, quoted commas, escaped quotes, embedded line breaks, empty input, malformed/unclosed quotes, row-shape errors, and repeated execution.
- Functional browser QA covered both sample and passing inputs across all six tools, plus empty/malformed inputs, duplicates, missing references, total/range boundaries, clear-file, reset, and repeat-run behavior. Copy report succeeded and contained the expected issue text. The browser harness did not surface a programmatic Blob download event, but the enabled download control and Blob/CSV handler completed without console errors.
- Responsive browser QA passed at 390, 768, 1024, 1280, and 1440 px. The final result table uses contained horizontal scrolling; no page-level horizontal overflow remained at any width. Console review found no warnings or errors on the exercised local pages.

### Risks and next task

- Large CSV files are processed in the main browser thread; no arbitrary upload-size promise is made. Very large projects may need a worker or streaming parser later, but adding that now would be speculative.
- The tools intentionally do not infer proprietary schemas, game-specific expansion rules, balance rules, manufacturer acceptance thresholds, or campaign semantics. Those are user-defined inputs or out of scope.
- Generic CSV utilities remain a search competitor. Measure Search Console impressions/clicks by the seven released URLs before expanding the cluster or changing page intent.
- Next discovery should not add another cluster immediately. Revisit Manufacturing Inspection or Campaign/Scenario Structure only if new demand evidence identifies at least four independent, stable-input decisions and resolves their safety/competition concerns.

### Research references checked

- Creator workflow discussions: `https://www.reddit.com/r/tabletopgamedesign/comments/kqlzfu`, `https://www.reddit.com/r/BoardgameDesign/comments/10spb7x`, `https://www.reddit.com/r/tabletopgamedesign/comments/1rn3lro/how_do_you_keep_track_of_rules_and_playtest/`, `https://www.reddit.com/r/tabletopgamedesign/comments/1uuj52u/those_of_you_whove_actually_manufactured_your/`, `https://www.reddit.com/r/tabletopgamedesign/comments/pguist`, and `https://www.reddit.com/r/BoardgameDesign/comments/1mdnysj`.
- Tabletop/data tools: `https://chitmunk.com/`, `https://chitmunk.com/guides/export-options`, `https://nandeck.com/features`, `https://www.dextrous.com.au/`, and `https://docs.dextrous.com.au/p/iknWFBnwyHkE9i/Google-Sheets`.
- Generic integrity/diff tools: `https://datadoctor.net/`, `https://csvworkbench.com/`, `https://filediffs.com/csv-compare`, `https://beantoolbox.com/tools/csv-foreign-key-checker`, and `https://www.diffquery.com/csv-compare`.

## 2026-08-20 - New workflow discovery gate and Tabletop Art Asset Handoff cluster (GO)

### Starting state and constraints

- Began at local `main` commit `29c1460`, clean but three commits behind `origin/main`. Fetched and fast-forwarded with `git pull --ff-only origin main` to clean commit `0f052ac` before discovery or implementation.
- Read `README.md` and the full `handover.md`, then built an exclusion map covering all 37 original calculators, Playtesting & Rulebook Validation, Game Data Integrity & Release QA, and every previously explored/rejected family. No previous rejection was renamed or repackaged.
- Preserved the existing homepage, header/footer partials, calculator logic, released Guides/Reference pages, and user-managed homepage badge/backlink area. No dependency, framework, backend, IDE, Guide, or Reference page was added.

### External discovery: 13 genuinely new workflow families reviewed

| New workflow family | Need / SERP signal | Competition or fit finding | Decision |
| --- | --- | --- | --- |
| Tabletop art commissioning and asset handoff | Board-game-specific creative-brief examples and asset spreadsheets repeatedly connect gameplay context, framing, dimensions, status, and named deliverables. Manufacturer artwork guides add a real final-file handoff stage. | Generic asset managers and tabletop layout suites exist, but reviewed results did not expose a small, browser-local commission-to-delivery QA workbench. | **GO** |
| Digital tabletop prototype packaging | Tabletop Simulator documents custom-deck sheets; creators repeatedly need deck-sheet generation and import packaging. | Official TTS guidance plus ShuffleKit, Boardssey, Durdle Games, Prototable, and open-source converters make this crowded and platform-specific. | REJECT |
| Iconography system consistency and proofing | Design guidance repeatedly stresses distinct silhouettes, consistent grammar, testing, and a glossary. | Semantic correctness and confusion cannot be safely inferred from static files without game context; adjacent to prior accessibility and terminology checks. | HOLD |
| Tutorial and onboarding sequence validation | Rulebook/design guidance supports examples, staged learning, and first-turn clarity. | Closely overlaps the released playtest/rulebook cluster; meaningful judgment depends on observed player behavior. | REJECT |
| Player-aid and reference-card coverage | Creator discussions show recurring demand for turn order, action reminders, costs, and exceptions at the table. | Coverage is game-specific and mostly duplicates rulebook completeness and blind-playtest readiness. | REJECT |
| Print-and-play bundle QA | Current community tools and discussions cover card PDF assembly, duplex alignment, cut marks, and bundle preparation. | Crowded by PnP generators and overlaps the released Print-and-Play Sheet and Cards per Sheet calculators. | REJECT |
| Board game product-photography shot planning | Tabletop photography specialists and media-kit guidance establish recurring component, setup, lifestyle, box, and campaign-image deliverables. | The static value collapses toward a checklist; lighting, styling, and image quality remain human decisions. | REJECT |
| Crowdfunding media deliverables planning | BackerKit and crowdfunding guidance define campaign-page, advertising, and social asset families. | Too close to the existing Crowdfunding cluster and current campaign-management products; four independent local tools were not justified. | REJECT |
| Organized-play and tournament-kit operations | Publisher organized-play programs use event guides, kits, reporting, and store-facing materials. | Usually account-backed, game-specific, and operational/player-facing rather than a durable creator workbench. | REJECT |
| Companion-app content and data handoff | Current companion apps and scenario editors use structured scenarios, state, custom content, localization, and packaged imports. | Requires a target app schema, software integration, or game-specific state model; static generic outputs would not be trustworthy. | REJECT |
| 3D-printed prototype part preparation | Designers report repeated model revisions and reprints for physical component testing. | Generic CAD/slicer tools dominate; the remaining tabletop-specific layer overlaps earlier prototype-material and component-design work. | REJECT |
| Educational-game objective alignment | Current learning-game worksheets map instructional goals, player actions, mechanics, feedback, time, and assessment. | Real but narrower than the site's core publisher/creator audience; useful evaluation remains pedagogical and playtest-dependent. | HOLD |
| After-sales replacement-part service | Publisher support pages demonstrate recurring missing/damaged component intake and component-identification work. | Requires customer data, inventory, fulfillment, and communication; adjacent to previously rejected fulfillment operations and unsafe as a backend-free cluster. | REJECT |

### Shortlist and hard gate

1. **Tabletop Art Asset Handoff — GO.** Recurring creator-to-artist-to-production workflow; five independent outputs; stable creator-entered or local-file inputs; local processing; no current internal duplicate; no account or proprietary data required.
2. **Digital Tabletop Prototype Packaging — REJECT.** Strong need, but major current tools and platform-specific import rules already own the intent; maintenance would follow external platform changes.
3. **Iconography System QA — HOLD.** Strong design need, but the valuable decision is semantic and visual, while deterministic checks would be shallow or overlap prior accessibility/terminology work.

The selected cluster passed every implementation gate: one coherent workflow, five independent decisions, static HTML/CSS/Vanilla JS feasibility, useful non-placeholder output, browser-local privacy, editable project/supplier thresholds, and no invented universal approval rule. Search ambiguity remains, so the released URLs should be measured independently in Search Console before adding adjacent art tools.

### Released scope

- Hub: `/tools/tabletop-art-asset-handoff.html`.
- Tool 1: `/tools/board-game-art-brief-builder.html` — generates a structured brief and identifies missing commissioning/review inputs.
- Tool 2: `/tools/board-game-art-asset-tracker.html` — summarizes status and finds duplicate IDs, missing briefs, invalid dates, and overdue incomplete assets in local CSV data.
- Tool 3: `/tools/artwork-delivery-manifest-checker.html` — reconciles an expected CSV with local filenames and reports missing, extra, duplicate, and same-base/wrong-format files.
- Tool 4: `/tools/board-game-image-resolution-checker.html` — reads local image pixel dimensions and calculates effective PPI against creator-entered trim, bleed, rotation, and minimum PPI.
- Tool 5: `/tools/artwork-credits-attribution-builder.html` — validates creator/role/rights/source/credit records and generates the exact approved publication credit block.
- Added shared behavior in `assets/js/art-handoff-calculators.js` and cluster-only responsive/report styling in `assets/css/art-handoff.css`; added six Tools-hub entries and six sitemap URLs. Public HTML count is now 81.
- Every released page contains direct title, description, robots, canonical, Open Graph, favicon, GA4 `G-V25YKRCX01`, and static page-specific JSON-LD. Tools use `WebApplication`; the Hub uses `CollectionPage`; all include a three-item `BreadcrumbList`.
- All project/supplier-dependent acceptance values remain user-entered. Outputs explicitly do not claim artistic quality, ownership, license compatibility, color/prepress approval, contract sufficiency, or manufacturer acceptance.

### QA completed before commit

- Static audit: `tools/content_audit.py` passed all 81 public pages with zero reported issues, including metadata, one H1, duplicate IDs, JSON-LD parse, internal targets/anchors, calculator-script connection, and orphan detection. `sitemap.xml` parsed; `assets/js/art-handoff-calculators.js` passed Node syntax parsing; `git diff --check` passed.
- Actual local-browser render sweep: all six new pages passed at 1440 × 900 and 390 × 844 with one Header, one Footer, one H1, correct canonical, GA4, static JSON-LD, zero page-level horizontal overflow, zero escaped panel/card bounds, and no `.html">` markup leak. The Tools hub anchor `#art-handoff` exposed all six cluster links.
- Mobile menu changed from closed/`aria-expanded=false` to visible/`true` and back correctly. Desktop and mobile full-page screenshots plus a mobile result screenshot were inspected.
- Functional paths exercised: valid and missing-field Art Brief; sample, clear-file, and empty-input Asset Tracker; sample Credits plus Reset; expected-manifest plus local multi-file delivery with missing, unexpected, and same-base wrong-format results; image-resolution pass at 1 PPI and fail at 100000 PPI using the existing SVG favicon. Repeated runs updated rather than duplicated output.
- Problems found and fixed during QA: quoted the comma-containing sample credit line; collapsed a same-base wrong extension from misleading missing+extra issues into one format error; constrained report tables to internal horizontal scrolling at 390 px instead of page-level overflow.
- Final exercised-tab console errors: 0; console warnings: 0. Local server requests for pages, shared partials, CSS, JavaScript, and favicon returned 200/304; no internal 404 appeared.

### Remaining risks and next recommendation

- Browser-readable image dimensions do not inspect production-native layers, color profiles, linked fonts, vector semantics, or rights. Final preflight and legal review remain outside the tools.
- The asset tracker uses the current date for overdue decisions, and all CSV/image processing runs on the main browser thread. No large-file performance promise is made.
- After deployment, verify all six public URLs, their assets/partials, 390 px and 1440 px layout, functional representative inputs, console errors, and response/source alignment. Then record the implementation commit, deployment result, and final `origin/main` state below.
- Next task: measure Search Console impressions/clicks for the Hub and five Tool URLs before adding any adjacent art page. Do not expand this cluster merely to increase page count.

### Research references checked

- Art workflow and handoff: `https://www.deckofwondersgame.com/2020/07/board-game-art-creative-brief-template.html`, `https://sites.google.com/view/indiana-game-design-template/art-and-sound-assets`, `https://gamepiece.studio/`, `https://cartamundi.com/en/technical/`, `https://www.qinprinting.com/blog/board-game-print-file-preparation/`, and `https://pandagm.com/wp-content/uploads/2022/10/PandaGM-GraphicDesignGuidebook-V4-0922.pdf`.
- Digital prototype tools: `https://kb.tabletopsimulator.com/custom-content/custom-deck/`, `https://shufflekit.com/tools/tabletop-simulator-card-maker`, `https://learn.boardssey.com/en/articles/12754661-tts-deck-editor-tool`, `https://www.durdlegames.com/decksheet-tool/index.html`, and `https://prototable.gg/`.
- Iconography, tutorial, and player aids: `https://madegooddesigns.com/board-game-design/`, `https://www.leagueofgamemakers.com/whats-that-symbol-mean-again-building-clear-iconography-into-your-game/`, `https://mindclashgames.com/news/board-game-iconography-how-smart-symbols-enhance-ux-and-playability/`, `https://victoriafraser.ca/2023/03/01/how-to-write-the-perfect-boardgame-rulebook-with-examples/`, and `https://ocw.mit.edu/courses/cms-608-game-design-spring-2014/c2ac8e16ad060f36e9755db63310853b_MITCMS_608S14_WrittenGuide.pdf`.
- PnP, photography, and campaign media: `https://www.meeplephotography.com/blog/the-art-of-board-game-photography-capturing-components-that-sell`, `https://www.meeplemountain.com/articles/how-to-create-a-killer-board-game-media-kit/`, `https://help.backerkit.com/article/607-asset-recommendations-for-your-marketing-campaign`, and `https://www.backerkit.com/blog/tabletop-games-crowdfunding-roadmap/campaign/draft-your-kickstarter-campaign-page/`.
- Other reviewed families: `https://slugfestgames.com/store-events/op/`, `https://www.fantasyflightgames.com/ffg_content/organized-play/support/op-flyer-booklet.pdf`, `https://github.com/NPBruce/valkyrie`, `https://github.com/Lurkars/gloomhavensecretariat`, `https://www.siue.edu/faculty-center/pdf/Educational-Game-Design-Planning-Worksheet.pdf`, `https://thamesandkosmos.zendesk.com/hc/en-us/articles/360047790614-Replacement-Parts-Request-Form`, and `https://www.reddit.com/r/3Dprinting/comments/kslml6`.

## 2026-08-20 - Tabletop Art Asset Handoff deployment confirmation

- Implementation commit `b5d02113e8990a9363cedadcc90baad6b9e91ae7` (`Build tabletop art asset handoff cluster`) was pushed to `origin/main`; the post-push comparison was 0 ahead / 0 behind.
- GitHub Pages run `32348489503` (`https://github.com/canghun13/tabletopmakerlab/actions/runs/32348489503`) completed successfully for exact head SHA `b5d02113e8990a9363cedadcc90baad6b9e91ae7` at 2026-08-20 08:23:07 UTC.
- Cache-bypassed public HTTP checks returned 200 for the Hub and all five Tools. Each response contained its exact canonical URL, one static JSON-LD block, GA4 `G-V25YKRCX01`, the shared art-handoff script reference, and the expected page H1.
- The deployed response text for all six HTML files matched the committed local source exactly after CRLF/LF normalization. The deployed Tools hub contained all six cluster entries, and the deployed sitemap contained all six URLs.
- Actual public-browser render sweep passed all six pages at 1440 × 900 and 390 × 844: Header 1, Footer 1, H1 1, static JSON-LD 1, correct canonical, GA4 present, zero escaped panel/card bounds, zero page-level horizontal overflow, and no `.html">` markup leak.
- Public functional QA passed representative paths for all five Tools: default Art Brief generation; three-row Asset Tracker sample; two-row Credits sample and generated credit text; Delivery sample with the local favicon correctly reported as an unexpected file plus three missing expectations; favicon resolution check produced a finite 40.5 PPI and the expected configured-threshold blocker.
- Public mobile menu passed closed/visible state and `aria-expanded=false/true`. Final public exercised-tab console errors: 0; warnings: 0. Eight deployed internal assets (site/calculator/cluster CSS, site/cluster JS, Header/Footer partials, favicon) returned 200; internal asset failures: 0.
- Final status: **GO cluster shipped and deployment-verified.** Remaining concerns are the documented prepress/legal/performance boundaries, not known defects. Measure Search Console URL performance before any follow-on art cluster work.

## 2026-08-20 - Existing growth-page upgrade: Rulebook Completeness Checker

### Starting state and search evidence

- Restored clean `main` from `507765d28be99978e6ba3b2801dedfa86bfcd058` before analysis. The repository contained 81 public pages and the completed Art Asset Handoff deployment record.
- No current GSC, Bing Webmaster Tools, or GA4 export was available in the repository, handover, supplied attachments, common export folders, or available connectors. Search Console opened only its signed-out landing page, so no date range or performance values were inferred.
- Historical handover/request context identified several existing pages with impressions; Rulebook Completeness Checker had the clearest specific Bing long-tail signal. A live Bing exact-query check on 2026-08-20 surfaced the deployed checker as the main result.
- Current SERP review found rulebook articles, templates, and blind-test checklists, but no directly comparable browser-local board-game rulebook completeness checker in the reviewed results. Card-draw probability had strong direct calculator competition, while Kickstarter's official guidance includes its own funding calculator and fee model.

### Hard gate and selected scope

- **UPGRADE:** `/tools/rulebook-completeness-checker.html` passed all five gates: an observed existing-query signal; a concrete UX/content gap; meaningful creator value; low rank/function risk; and a change larger than cosmetic SEO.
- The previous form contained a visibly corrupted legend, did not define Clear/Unclear/Missing, and returned only section names. The upgrade preserves URL, title, H1, canonical, Open Graph, WebApplication JSON-LD, and the existing default choices.
- Added explicit rating criteria, an 11-part checklist explanation, a worked review example, result interpretation, evidence-oriented blind-test guidance, and direct linkage to the Playtesting & Rulebook Validation workflow.
- Results now put missing sections before unclear sections and generate section-specific revision actions plus a next-validation instruction. Shared CSS only adds the new instructions panel style; shared JS changes only the Rulebook handler.
- No page, sitemap entry, Tools-hub entry, Guide, Reference, dependency, or framework was added. The homepage and user-managed badge/backlink area were not changed.

### QA and deployment

- Static QA passed: Node syntax, `git diff --check`, targeted HTML/title/H1/canonical/JSON-LD/internal-target checks, and `tools/content_audit.py` across all 81 public pages with no reported issue.
- Functional browser QA passed default, all-clear, one-missing/one-unclear, all-11-missing, reset, repeated update, and Copy control status paths. Output contained no `undefined` or `NaN`. Fixed-option selects have no empty/invalid numeric state. The unchanged Print handler was not expanded.
- Responsive local QA passed the changed page at 390, 768, 900, 1024, 1280, and 1440 px with zero page-level horizontal overflow, one H1, loaded Header/Footer, and contained calculator/result panels. Mobile and desktop screenshots were visually inspected. The Blind Playtest Readiness Checker passed representative shared-asset regression at 390 and 1440 px, including its ready/reset states. Exercised local console warnings/errors: 0.
- Implementation commit `3911a1f68e146b486f64503cdab2e35559dc3347` (`Improve rulebook completeness checker`) was pushed to `origin/main`. GitHub Pages run `32366377892` completed successfully for that exact SHA.
- Cache-bypassed public HTTP checks returned 200 for the page, changed CSS/JS, Header/Footer partials, and favicon. Public HTML matched the committed local HTML exactly after CRLF/LF normalization and contained the new instructions with no corrupted legend.
- Public runtime verification passed the default and missing-Setup result paths, 390 and 1440 px layouts, Header/Footer loading, one H1, and zero horizontal overflow. Exercised public console warnings/errors: 0.

### Remaining measurement need

- This upgrade is evidence-led but current platform performance metrics remain unavailable. Do not claim traffic, click, CTR, or ranking improvement until a dated GSC/Bing/GA4 export is supplied or authenticated access becomes available.
- Measure the upgraded URL's query, impressions, clicks, CTR, average position, landing-page engagement, and outbound/internal workflow use before making another content or logic expansion.

## 2026-08-24 - New workflow discovery and Board Game Balance Test Analysis cluster (GO)

### Starting state and exclusions

- Began from a clean `main` at `f4490e6e6ffc4b95cc80b3da52d120250bdb854f`; local `HEAD`, `origin/main`, and the remote `refs/heads/main` matched after fetch, with 0 ahead / 0 behind.
- Read the full README and handover before research. The exclusion map covered all 37 original calculator workflows, Playtesting & Rulebook Validation, Game Data Integrity & Release QA, Tabletop Art Asset Handoff, the Rulebook upgrade, and every prior HOLD/REJECT family.
- In particular, this pass did not rename or recycle fulfillment/carton, publishing pitch, convention operations, manufacturing timeline, prototype cutting/materials, assembly labor, retail/wholesale, collation, footprint/setup, prepress/dielines, accessibility, localization, safety/regulatory, manufacturing inspection, campaign/scenario structure, constrained setup generation, review-copy operations, digital prototype packaging, iconography, onboarding/player aids, PnP packaging, product photography, crowdfunding media, organized play, companion apps, 3D parts, educational alignment, replacement service, or playtest-feedback collection.
- The homepage and its user-managed badge/backlink area were not opened for editing and remain byte-for-byte outside the diff. No dependency, framework, backend, system setting, Guide, or Reference page was added.

### Broad discovery: 40 genuinely new workflow/search families

1. Quantitative playtest outcome analytics.
2. First-player and seat equity analysis.
3. Faction matchup analysis.
4. Score-path contribution analysis.
5. Game-length and pacing data analysis.
6. Game-economy source/sink modeling.
7. Resource-conversion and arbitrage QA.
8. Engine growth-curve simulation.
9. Card/ability cost-value curve modeling.
10. Market-row churn modeling.
11. Map/network structural QA.
12. Starting-position fairness analysis.
13. Route bottleneck and redundancy analysis.
14. Modular-board combination coverage.
15. Scoring-system architecture QA.
16. Victory-path coverage analysis.
17. Endgame-trigger pacing analysis.
18. Equal-turn and turn-order fairness planning.
19. Action-economy capacity modeling.
20. Worker-placement space-capacity planning.
21. Asymmetric faction stat-budget analysis.
22. Cooperative difficulty scaling.
23. Solo/automa decision-deck design.
24. Draft-pool composition planning.
25. Auction-mechanism stress testing.
26. Hidden-information leakage mapping.
27. Bluff/hidden-role distribution planning.
28. Decision-space branching estimation.
29. State-space coverage planning without test-case generation.
30. Player-elimination timing analysis.
31. Runaway-leader and score-gap trajectory analysis.
32. Catch-up mechanism evaluation.
33. Action-use and dead-option analysis.
34. Component-use frequency and wear analysis.
35. Simultaneous-action conflict mapping.
36. Timing-window dependency mapping.
37. Deck exhaustion and reshuffle pacing.
38. Random-event impact distribution.
39. Team-role coverage and balance.
40. Technology-tree dependency and balance QA.

### Mid validation: 11 candidates

| Candidate | Workflow / SERP finding | Independence / static fit | Mid decision |
| --- | --- | --- | --- |
| Quantitative balance analytics | Creator discussions repeatedly describe manually tracking wins, scores, player counts, and game length in spreadsheets. Reviewed alternatives skew toward account platforms, services, simulations, or game-specific public statistics. | Five distinct post-playtest datasets and decisions; local CSV; deterministic descriptive statistics. | DEEP |
| Game-economy modeling | Repeated source/sink and conversion-spreadsheet need; Machinations and a current economy calculator confirm tool intent. | Static math is feasible, but custom resource semantics and strong digital/live-economy competition weaken the tabletop-specific gap. | DEEP |
| Map/network QA | Creators ask about adjacency, asymmetric maps, routes, and starting balance; exact generic tool SERPs were sparse. | Graph checks are feasible, but input construction is complex and the natural value may collapse into one suite rather than four independent URLs. | DEEP |
| Turn/endgame pacing | Real questions around turn-order advantage, equal turns, game length, and end triggers. | Useful pieces exist, but the strongest quantitative work belongs inside outcome analytics and does not justify four separate tools. | DEEP |
| Scoring-system QA | Real concern around point-salad concentration, alternate paths, and end scoring. | Score-path analysis is strong; the remaining proposed pages overlapped or depended on custom game semantics. | MERGE one tool into winner |
| Asymmetric faction balance | Faction budgets and matchup fairness recur in asymmetric-design discussions. | Matchup outcomes are strong; generic stat budgets require game-specific value assumptions. | MERGE one tool into winner |
| Cooperative difficulty scaling | Designers need difficulty to hold across player counts and roles. | Outcomes are measurable, but generic difficulty models require game-specific loss states, action economies, and AI rules. | HOLD |
| Solo/automa design | Current solo modes and automa decks validate a real workflow. | Decision tables and priorities are deeply game-specific; search results are often game-specific content rather than tool intent. | HOLD |
| Card/ability cost curve | Spreadsheet valuation and curve comparisons recur. | Feasible but subjective attributes require creator weighting; adjacent to economy modeling. | HOLD |
| Draft-pool planning | Pool size, copies, seats, and archetype coverage are recurring draft concerns. | Deterministic pieces exist, but direct search demand and four-tool independence were weaker. | HOLD |
| Hidden-information / role distribution | Role counts, bluff density, and information access are recurring social-deduction concerns. | Many player-facing setup generators compete; semantic safety depends on individual game rules. | REJECT |

### Deep validation: four finalists

| Finalist | Demand and long-tail | SERP / competitor gap | Independence and risk | Decision |
| --- | --- | --- | --- | --- |
| **Board Game Balance Test Analysis** | Repeated creator spreadsheet workflows and direct questions around win rate, first-player advantage, matchup cells, player counts, score paths, and sample uncertainty. | Reviewed results were game-specific stat sites, account-backed analytics/simulation platforms, consulting/services, or a generic win-rate calculator; a free browser-local post-hoc human-playtest CSV workbench was fragmented or absent. | Five truly different inputs/decisions; stable math; local files; editable review rules; explicit non-causal language; no internal duplicate. | **GO** |
| Game Economy Modeling | Strong spreadsheet/source-sink workflow and useful long-tail around conversion rates, faucets/sinks, and growth curves. | Current economy calculators and Machinations compete, especially for digital/live economies. | Four possible tools, but user-defined semantics and weighting raise interpretation risk. | HOLD |
| Map & Network Balance QA | Real adjacency, route, starting-position, and modular-map questions with sparse exact tool SERPs. | Game-specific generators exist, while a generic tabletop graph checker remains less obvious. | Input UX is costly and proposed pages naturally converge on one graph model; fails the four-independent-tool release gate. | HOLD |
| Turn Order & Endgame Pacing Lab | First-player and equal-turn questions are recurring, with real quantitative analysis examples. | Tool SERP is sparse, but the strongest parts are a seat analyzer and duration comparison. | Only two or three strong independent outputs; both integrate naturally into quantitative balance analytics. | REJECT / MERGE |

### Winner and hard-gate rationale

- **Winner: Board Game Balance Test Analysis.** It passed all release gates: at least four independent tools (five released), a recurring creator problem visible in actual spreadsheet practice, several defensible long-tail intents, a weak/fragmented exact tool SERP, stable browser-local inputs, deterministic calculations, low maintenance, and low safety risk when uncertainty and confounding are stated directly.
- This is not a duplicate of the existing Playtesting cluster, which plans sessions, prioritizes coverage/issues, and checks rulebook/readiness inputs. It also does not duplicate Data Integrity QA, which checks files and releases rather than observed game outcomes.
- The 95% interval uses the Wilson score method. Review bands, minimum samples, baselines, and flag thresholds are creator-entered. Outputs say “review signal,” “more evidence needed,” or “interval overlaps”; they do not claim that a game, faction, seat, or strategy is balanced or causal.

### Released scope

- Hub: `/tools/board-game-balance-test-analysis.html`.
- Tool 1: `/tools/board-game-win-rate-confidence-calculator.html` — observed binary win rate, 95% Wilson interval, target band, and next-evidence interpretation.
- Tool 2: `/tools/first-player-advantage-analyzer.html` — local CSV seat results grouped by version and player count against equal-seat baselines.
- Tool 3: `/tools/board-game-faction-matchup-analyzer.html` — order-normalized matchup results, decisive-game intervals, preserved draws, and low-sample flags.
- Tool 4: `/tools/player-count-balance-analyzer.html` — duration and score-spread summaries compared with a creator-selected baseline count.
- Tool 5: `/tools/board-game-score-path-analyzer.html` — long-form scoring-category share and winner association without a synthetic balance score.
- Added shared analysis/parsing/UI behavior in `assets/js/balance-analysis-calculators.js`, cluster-only styling in `assets/css/balance-analysis.css`, and deterministic Node assertions in `tools/balance_analysis_fixtures.js`. Updated only the Tools index and sitemap outside the new files. Public HTML count is now 87.
- All six pages include direct metadata, canonical, Open Graph, GA4, static page-specific JSON-LD, Header/Footer partials, and internal workflow links. CSV data remains local to the browser tab.

### Pre-commit QA completed

- Static/content: `tools/content_audit.py` passed all 87 public pages with no issue; each new page has exactly one title, description, canonical, H1, and static JSON-LD block; `git diff --check` passed apart from existing Windows line-ending notices.
- Deterministic fixtures: quoted commas/quotes, malformed row shape, unclosed quote, Wilson interval, impossible wins, seat grouping, reversed matchup normalization, draws, player-count comparisons, and score-path aggregation all passed in `tools/balance_analysis_fixtures.js`.
- Functional local browser: all five tools passed normal/sample runs, repeat runs, reset, clear/empty errors, enabled copy state, and expected row/group counts. Win-rate boundary 0/10 and impossible 11/10 paths passed. A real local CSV was selected through the visible file chooser and produced the expected four-game/two-seat report.
- Responsive local browser: all six pages passed at 390, 768, 900, 1024, 1280, and 1440 px (36 page/width combinations) with Header, Footer, H1, and zero document-level horizontal overflow. A populated score-path table also passed all six widths; its 680 px table scrolls only inside the report wrapper. Mobile and desktop screenshots were visually inspected, and the mobile navigation opened successfully.
- A real-browser check exposed a stale shared-site-CSS collision on the generic `.result-panel` name. Versioning the site CSS reference on the six new pages loaded the current stylesheet and eliminated the collision; the full responsive sweep then passed.
- Regression checks covered the homepage, Tools index, Dice Probability Calculator, and Rulebook Completeness Checker at 390 and 1440 px. Header/Footer/H1 remained present, the new Tools section exposed six links, and the homepage remained outside the diff. The persistent test browser reported a pre-existing 12 px mobile overflow on unversioned legacy pages only; new pages passed at 0 px and no shared legacy file was changed.
- Exercised local console errors: 0. No new install, dependency, system change, network-backed runtime, or upload endpoint was introduced.

### Research references checked

- Creator data workflow and balance practice: `https://www.reddit.com/r/tabletopgamedesign/comments/1c7n1av`, `https://www.reddit.com/r/tabletopgamedesign/comments/1p1afs0/how_do_you_test_game_balance_genuinely_curious/`, `https://www.reddit.com/r/tabletopgamedesign/comments/15eck82`, `https://www.reddit.com/r/tabletopgamedesign/comments/kqlzfu`, and `https://neutronium.games/blog/board-game-playtesting-guide`.
- First-player and matchup analysis: `https://boardgamegeek.com/thread/3272118/how-to-quantify-first-player-advantage`, `https://www.reddit.com/r/BoardgameDesign/comments/1rwzk4w/first_player_advantage/`, and `https://jelmata.com/blog/does-the-first-player-have-an-advantage`.
- Current competitors/alternatives: `https://absurdtools.com/win-rate-confidence/`, `https://github.com/TabletopFoundry/playtestai`, `https://playtestplaza.com/`, `https://dustinsdesignerden.com/`, `https://www.boardgamebalancelab.com/`, and `https://www.tabletoprnd.co.uk/`.
- Other finalists: `https://cuzus.games/en/tools/game-economy-balance-calculator/`, `https://machinations.io/`, `https://boardgamegeek.com/thread/3556613/asymmetrical-map-region-adjacency-and-game-balance`, `https://github.com/Qsanti/catan-forge`, and `https://hexwright.app/`.
- Statistical method: NIST Wilson/proportion interval references at `https://itl.nist.gov/div898/handbook/prc/section2/prc241.htm` and `https://itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm`.

### Deployment next step

- Commit and push this one cluster only, wait for the matching GitHub Pages run, then verify all six public HTML responses, shared assets/partials, committed-vs-deployed source, representative production functionality, 390/1440 production layout, and console/runtime status. Record the exact implementation SHA and Pages run below before considering the release complete.

## 2026-08-24 - Board Game Balance Test Analysis deployment confirmation

- Implementation commit `49fdf231e53ed2b61e18085ab8ed2fb2e19a19d5` (`Build board game balance analysis tools`) was pushed to `origin/main`.
- GitHub Pages run `32725674174` (`https://github.com/canghun13/tabletopmakerlab/actions/runs/32725674174`) completed successfully for that exact implementation SHA at 2026-08-24 03:11:10 UTC.
- Cache-bypassed public HTTP checks returned 200 for the Hub and all five Tools. Each deployed HTML response matched the committed file exactly after CRLF/LF normalization and contained one H1, its canonical, one static JSON-LD block, and GA4 `G-V25YKRCX01`.
- Deployed shared assets passed HTTP checks: versioned site CSS, calculator CSS, balance-analysis CSS, versioned site JS, balance-analysis JS, Header/Footer partials, and favicon all returned 200. The public Tools index exposed all six cluster links, and the public sitemap contained all six URLs.
- Actual public-browser layout QA passed all six pages at 390 and 1440 px (12 combinations) with one Header, one Footer, one H1, one JSON-LD block, and zero page-level horizontal overflow.
- Public functional QA passed all five Tools with the committed default/sample datasets and expected game/table row counts: Win 20/4, Seat 12/2, Matchup 10/1, Player Count 9/3, and Score Path 4/3. The Score Path copy control placed the expected report text on the browser clipboard.
- Public mobile navigation opened successfully at 390 px with zero page overflow. Exercised production console errors: 0.
- Final release status: **GO cluster shipped and production-verified.** Measure Search Console impressions and clicks by URL before adding adjacent balance/economy/map tools; do not expand merely to increase page count.

## 2026-08-24 - Review-rules field alignment repair

- Reported production defect: the two-column Review rules blocks on First-Player & Seat Advantage Analyzer and Board Game Faction Matchup Analyzer allowed independent content height to move an input vertically when the opposite label wrapped or only one field had helper text.
- Root cause: each `.field` used content-driven grid rows. The longer First-Player label pushed its left input down while the right helper occupied an otherwise unreserved support row.
- Fix: one small, cluster-scoped CSS rule in `assets/css/balance-analysis.css` gives the two affected forms a desktop `label / input / support` grid with a two-line label minimum and a reserved support minimum. The fields stretch to their common grid row, keeping input top/bottom edges, field bottoms, divider, and action row aligned. At `<=820px`, the affected Review rules grids become one column and remove all label/support reservation so each helper remains directly below its own input.
- No page markup, user-facing wording, calculator/analyzer logic, global form CSS, homepage badge/backlink content, or unrelated page was changed.
- Local Chromium-family QA passed for both pages at 1440, 1280, 1024, 768, and 390 px. Desktop (1440/1280/1024) had 0 px input-top, input-bottom, and field-bottom deltas; widths were balanced and document overflow was 0. At 768/390, fields stacked at full width, helpers remained directly below their inputs, no reserved blank desktop row remained, and document overflow was 0.
- Visual inspection covered the desktop First-Player Review rules block after repair. Functional regression passed: Seat sample yielded `No configured seat signal`, 12 games, 2 rows; Matchup sample yielded `No configured matchup signal`, 10 games, 1 row; Reset restored Ready/No file selected on both. Exercised console warnings/errors: 0. `tools/balance_analysis_fixtures.js`, `tools/content_audit.py`, and `git diff --check` passed before commit.

## 2026-08-31 - New workflow discovery and Board Game Royalty Reporting & Reconciliation cluster (GO)

### Starting state and exclusion boundary

- Started from a clean `main` at `56c85ab6122236ebc148f4af2cf0895ee3cf6183`; local `HEAD`, `origin/main`, and remote `refs/heads/main` matched after fetch and `git pull --ff-only`, with 0 ahead / 0 behind.
- Read the full README and handover before research. The exclusion map covered every existing calculator and all released clusters: Playtesting & Rulebook Validation, Game Data Integrity & Release QA, Tabletop Art Asset Handoff, Board Game Balance Test Analysis, and the Rulebook Completeness upgrade.
- Also excluded every previously reviewed, merged, held, or rejected workflow family recorded above, including fulfillment/cartons, publisher pitch/submission, conventions, manufacturing timelines and approvals, prototype cutting/materials/assembly, retail/wholesale, collation, setup footprint, prepress/dielines, accessibility, localization, safety/regulatory, manufacturing inspection, campaign/scenario QA, reviewer/demo copies, digital tabletop packaging, iconography, onboarding/player aids, PnP packaging, photography/media, organized play, companion apps, 3D parts, educational alignment, replacement service, and feedback collection/forms.
- The 40 balance-analysis discovery families and the four balance finalists were hard exclusions, including economy modeling, map/network QA, turn-order/endgame pacing, score/faction/player-count analysis, and all related subfamilies.
- Existing publishing calculators forecast proposed economics (`board-game-royalty-calculator`, `royalty-method-comparison`, `advance-recoupment-calculator`, and `licensing-deal-comparison`). The selected cluster begins only after a contract and actual sales/receipts exist; it does not change or duplicate those planning calculators.
- The homepage and the user-managed homepage/footer badge or backlink area were not edited. No dependency, framework, backend, system setting, Guide, or Reference page was added.

### Broad discovery: 60 genuinely new workflow/search families

1. Royalty statement audit and reconciliation.
2. Royalty statement generation from actual sales lines.
3. Royalty report normalization across channel exports.
4. Royalty payment schedule and lateness checking.
5. Sublicense and foreign-rights revenue-share reconciliation.
6. License rights availability and territory matrices.
7. Rights reversion and expiry monitoring.
8. Minimum-guarantee compliance and shortfall checks.
9. Royalty reserve-against-returns rollforwards.
10. Royalty deduction and calculation-base validation.
11. Multi-title quarterly royalty close control.
12. Royalty dispute evidence-pack assembly.
13. Distributor remittance reconciliation.
14. Purchase-order, invoice, and receipt three-way matching.
15. Wholesale return and credit-note reconciliation.
16. Tabletop publishing cash-conversion calendars.
17. Production-order foreign-exchange exposure ledgers.
18. Crowdfunding payout and platform-fee reconciliation.
19. Crowdfunding refund and chargeback actuals reconciliation.
20. Pledge-manager to payment-processor reconciliation.
21. Preorder deposits and deferred-revenue tracking.
22. Creator-collaborator payment approval ledgers.
23. Freelancer milestone and invoice reconciliation.
24. Manufacturer deposit and progress-payment reconciliation.
25. Publishing contract obligation calendars.
26. Contract approval-rights matrices.
27. Designer credit and complimentary-copy entitlement tracking.
28. License territory-overlap conflict checks.
29. License performance-threshold monitoring.
30. Sublicense approval-request tracking.
31. Sell-off-period inventory and royalty tracking.
32. Option and renewal-window tracking.
33. Artwork and asset usage-rights matrices.
34. Stock-art and font-license evidence checking.
35. Contributor compensation-obligation matrices.
36. Community and user-generated-content license logs.
37. Open-license compatibility checks for game assets.
38. Adaptation, digital, and platform-rights maps.
39. Co-publishing responsibility matrices.
40. Publishing contract term comparison and change review.
41. Board-game editorial house-style sheet building.
42. Copyediting consistency linting for tabletop terminology.
43. Rules reading-level and sentence-complexity analysis.
44. Cross-document numeric consistency checking.
45. Rule example and page-reference auditing.
46. Errata and change-impact logging.
47. FAQ-to-rulebook coverage mapping.
48. Box-copy claim consistency checking.
49. Player-count, play-time, and age-claim consistency auditing.
50. Copyright and trademark notice metadata auditing.
51. Component and packaging sustainability scenario planning.
52. Packaging plastic-reduction comparisons.
53. Freight-mode emissions scenario comparisons.
54. Distributor product-metadata validation.
55. UPC, EAN, and internal SKU format validation.
56. Cross-channel product-listing consistency checks.
57. Crowdfunding revenue-classification worksheets.
58. Creator royalty close dashboards.
59. Royalty payment-notice pack generation.
60. Publishing document-retention and evidence checklists.

Families were screened out at this stage when they were mainly legal interpretation, stateful alerting, generic bookkeeping, unstable emissions-factor claims, account-backed workflow, or too close to an existing cluster. The long list is a discovery record, not a recommendation to build 60 pages.

### Mid validation: 12 candidates

| Candidate | Workflow / SERP finding | Static independence / risk | Mid decision |
| --- | --- | --- | --- |
| Royalty reporting and reconciliation | Tabletop contract guidance and creator discussions show recurring reporting/payment friction; available products are mostly account SaaS or publisher systems. | Six independent close jobs; user-entered contract terms; local CSV; deterministic arithmetic. | DEEP |
| Royalty statement generation | Actual sales lines must be transformed into a reviewable statement rather than a deal forecast. | Strong static workflow, but most useful as one tool inside royalty close. | MERGE into finalist |
| Licensing rights availability administration | Rights, territories, languages, terms, and availability are real publishing records. | Matrix tools are feasible, but legal interpretation and persistent catalog state are meaningful risks. | DEEP |
| Contract obligation and deadline control | Statements, payments, approvals, renewals, and reversions create recurring deadlines. | Date checking is static; complete obligation extraction would imply legal advice and document parsing. | DEEP with narrow scope |
| Quarterly publishing close | Sales, returns, reserves, shares, and payments form a repeatable period-close workflow. | Strong recurrence, but it is the umbrella workflow for the royalty finalist. | MERGE into finalist |
| Crowdfunding payout reconciliation | Platform exports and processor payouts create a real post-campaign close problem. | Deterministic and export-driven, but adjacent to the existing Crowdfunding cluster. | DEEP |
| Board-game editorial style QA | Specialist tabletop editors and recurring rulebook consistency work confirm demand. | Some deterministic checks, but broad grammar competition and semantic false positives weaken the free-tool gap. | DEEP |
| Rules readability analysis | Long sentences, terminology, and information order are common author concerns. | Browser-local text analysis is feasible, but overlaps the existing Rulebook work and generic readability tools. | HOLD |
| Sustainability scenario planning | Current tabletop sustainability guides validate an emerging production workflow. | Useful static comparisons exist, but factors and environmental claims need dated sourcing and frequent maintenance. | DEEP |
| Publisher payment and invoice reconciliation | Independent publishers repeatedly reconcile invoices, deposits, remittances, and receipts. | Valuable but generic accounting SERPs are crowded; weak tabletop-specific differentiation. | HOLD |
| Board-game product metadata QA | Distributor listings require consistent title, SKU, player, time, age, and identifiers. | Good static fit, but only two or three strong independent tools survived overlap checks. | HOLD |
| Contributor rights and payment ledger | Art, editing, writing, licensing, credits, and payments create an evidence workflow. | Requires persistent project state and overlaps the Art Asset Handoff cluster. | REJECT |

### Deep validation: five finalists

| Finalist | Demand and long-tail evidence | Competitor / SERP gap | Independence and risk | Decision |
| --- | --- | --- | --- | --- |
| **Board Game Royalty Reporting & Reconciliation** | Contract guidance explicitly treats reporting/payment as a continuing obligation, current tabletop discussions describe missed or unclear payments, and royalty systems market recurring statements and reconciliation. Long-tail jobs include statement building, expected-vs-reported checks, escalator-band crossing, sublicense shares, returns reserves, and due-date review. | Tabletop-specific results skew toward paid/account products such as RoyaltyDesk and Pitch2Table; adjacent book/music royalty SaaS confirms the workflow but does not provide a free, no-account, browser-local tabletop close workbench. | Six independent inputs and decisions; stable arithmetic; all terms entered by the user; no upload; low maintenance. Clear post-contract boundary from existing forecast tools. | **GO** |
| Licensing Rights Availability & Contract Obligations | Rights catalogs, territories, languages, expiries, approvals, and reversions are established publishing operations. | Rights-management products and Frankfurt Rights documentation confirm the workflow; free tabletop tooling is sparse. | Strong gap, but useful alerts require persistent state and contract interpretation can become legal advice. | HOLD |
| Crowdfunding Payout Reconciliation | Kickstarter and BackerKit document downloadable reports, fee breakdowns, and collected-revenue reporting. | Free exact-match reconciliation tools are sparse. | Four possible tools, but the cluster sits close to existing Crowdfunding calculators and platform export schemas can change. | HOLD |
| Board Game Editorial QA | Specialist board-game editors advertise rulebook-specific editing and proofreading. | Search results are mostly services or generic grammar/readability products. | Demand is real, but high-quality semantics are difficult without language models and the scope overlaps existing Rulebook Validation. | HOLD |
| Tabletop Sustainability Scenario Planning | Current board-game sustainability guides and calculators show creator/publisher interest. | Free tabletop-specific scenarios remain fragmented. | Static calculations are possible, but factors, boundaries, and claims are unstable; epistemic and maintenance risk is higher than the winner. | HOLD |

### Winner and release-gate rationale

- **Winner: Board Game Royalty Reporting & Reconciliation.** It passed the release gates: one recurring quarterly/period-close workflow, six genuinely independent tools, a fragmented free SERP, user-entered contract rules, deterministic browser-local calculations, low ongoing data maintenance, and a precise non-overlap boundary.
- The cluster does not infer a contract, royalty rate, deduction, reserve policy, currency conversion, tax treatment, audit right, or payment duty. Every decision-driving term comes from the user's agreement or statement. Pages identify themselves as working checks, not legal, tax, or accounting advice.
- No synthetic rating, opaque score, or causality claim was added. Review flags compare entered expected and reported amounts or entered dates only.

### Released scope

- Hub: `/tools/board-game-royalty-reporting-reconciliation.html`.
- Tool 1: `/tools/board-game-royalty-statement-builder.html` — turns actual channel sales lines into a working earned-royalty statement.
- Tool 2: `/tools/royalty-statement-reconciler.html` — recalculates expected line royalties and flags entered reported variances.
- Tool 3: `/tools/tiered-royalty-recalculator.html` — allocates one period across cumulative net-unit royalty bands.
- Tool 4: `/tools/sublicense-royalty-reconciler.html` — checks gross receipts, allowed deductions, contractual share, and reported designer/publisher share.
- Tool 5: `/tools/royalty-returns-reserve-rollforward.html` — rolls opening reserve, return reversals, release, and current holdback into a period settlement.
- Tool 6: `/tools/royalty-statement-payment-schedule-checker.html` — compares entered statement/payment due and actual dates and distinguishes pending from late items.
- Added shared CSV/calculation/report behavior in `assets/js/royalty-close-calculators.js` and cluster-only presentation in `assets/css/royalty-close.css`. Updated `tools/index.html`, `sitemap.xml`, and `llms.txt`. Public sitemap HTML count is now 94.
- Each new public page has direct title, description, canonical, robots, viewport, Open Graph, GA4, favicon, and page-specific static JSON-LD. CSV content and form values stay in the browser tab.
- No Guide or Reference page was added because the calculators already contain the necessary method, input, limitation, and interpretation content; adding a thin supporting page would not improve the workflow.

### Local QA completed

- Static/content: `tools/content_audit.py` passed all 96 repository HTML files (94 public pages plus two partials) with no broken target, broken anchor, duplicate ID, missing canonical, or H1 issue. A separate structural parser check found zero non-HTML5 structural errors on the seven new pages.
- SEO/data: all seven pages passed required metadata, canonical/OG agreement, GA4 `G-V25YKRCX01`, JSON-LD parsing, and sitemap membership checks. `sitemap.xml` parses with 94 unique public URLs. `node --check assets/js/royalty-close-calculators.js` and `git diff --check` passed; only normal Windows line-ending notices were printed.
- Deterministic calculations passed for quoted CSV parsing, statement net units and earned royalty, reported variance flags, tier breakpoint allocation, sublicense shares, reserve settlement/closing reserve, and statement/payment timing states.
- Browser functionality passed all six tools with built-in/default datasets. Expected results were Statement `US$1,404.24`; Reconciler `1 review flag` and `-US$0.96`; Tiered `US$1,854.00` across 500/1,300 units; Sublicense `1 review flag`; Reserve settlement `US$3,360.00` and closing reserve `US$1,020.00`; Schedule `2 timing flags`.
- Responsive browser QA passed the Hub plus six Tools at 390, 768, 900, 1024, 1280, and 1440 px: 42 page/width combinations, Header/Footer/H1 present, zero document-level horizontal overflow, zero visible `.html\">`/tag leakage, and correct mobile-nav visibility. Wide result tables remain inside their own horizontal report wrapper.
- Representative regression browser QA passed Home, Tools, existing Board Game Royalty Calculator, Board Game Balance Test Analysis, Distribution & Royalties Guide, Card Sizes Reference, About, Contact, and Privacy at 390 and 1440 px: 18 combinations, zero overflow, zero broken images, and correct Header/Footer/H1.
- Mobile navigation opened and closed at 390 px with correct `aria-expanded` state and zero overflow. Mobile Hub and desktop Tiered Calculator screenshots were visually inspected for text clipping, overlap, button/card layout, menu, and table behavior.
- The local HTTP server returned 200 for every exercised HTML, CSS, JS, partial, and favicon request; exercised browser console warnings/errors were 0.
- A same-port browser-cache collision initially reused partials from another local project on port 4173. This was a QA-environment collision, not a repository defect. Repeating the complete browser run on the unique origin `http://127.0.0.1:48937` loaded the correct Tabletop Maker Lab partials and assets. No site file was changed to hide the collision.

### Research references checked

- Tabletop contracts and reporting/payment practice: `https://www.ttgda.org/contract-basics`, `https://www.geniusgames.org/blogs/behind-the-scenes-at-genius-games/how-designer-royalties-work`, `https://www.reddit.com/r/tabletopgamedesign/comments/11nwfac`, `https://www.reddit.com/r/tabletopgamedesign/comments/1j52jvr`, and `https://www.reddit.com/r/tabletopgamedesign/comments/1hgtn2t`.
- Current royalty reporting alternatives and methods: `https://royaltydesk.org/how-it-works`, `https://pitch2table.com/`, `https://royaltally.com/`, `https://royalty-reporting.com/resources/calculators/audit-exposure-estimator`, `https://royalty-reporting.com/resources/calculators/mg-shortfall-calculator`, `https://royaltieshq.com/blog/reserves-against-returns/`, and `https://www.consonance.app/docs/1-edit-a-contract/`.
- Other finalists: `https://help.kickstarter.com/hc/en-us/articles/4401991628827-I-ve-received-my-project-payout-how-can-I-get-an-invoice-breaking-down-the-fees`, `https://help.kickstarter.com/hc/en-us/articles/115005135894-How-can-I-use-the-downloaded-backer-report`, `https://help.backerkit.com/article/704-revenue-collected-in-reporting`, `https://support.frankfurtrights.com/hc/en-001/articles/360007027837-How-do-I-assign-rights-to-my-titles`, `https://moltencloud.com/rights`, `https://theeditor.games/board-game-editing-and-proofreading/`, `https://benjaminkocher.com/rule-book-editing/`, and `https://dataspelsbranschen.se/s/Play-Create-Calculate_Guide2024.pdf`.

### Deployment next step

- Commit and push this single cluster, wait for the matching GitHub Pages deployment, then compare committed and deployed HTML, verify all seven public pages and shared assets, exercise representative production functionality, and repeat 390/1440 production layout and console checks. Record exact implementation and deployment identifiers below before calling the release complete.

## 2026-08-31 - Board Game Royalty Reporting & Reconciliation deployment confirmation

- Implementation commit `e272f6dcf3764c8831eb9ab8f41f338717c417c2` (`Build board game royalty reporting tools`) was pushed to `origin/main`; local `HEAD` and `origin/main` matched immediately after push.
- GitHub Pages run `33351583193` (`https://github.com/canghun13/tabletopmakerlab/actions/runs/33351583193`) completed successfully for that exact implementation SHA at 2026-08-31 02:44:36 UTC.
- Cache-bypassed public HTTP checks returned 200 for the Hub and all six Tools. Every deployed HTML response matched its committed file exactly after CRLF/LF normalization and contained its canonical, one static JSON-LD block, and GA4 `G-V25YKRCX01`.
- Deployed shared assets passed HTTP checks: site CSS, calculator CSS, royalty-close CSS, site JS, royalty-close JS, Header/Footer partials, favicon, Tools index, and sitemap all returned 200. The public Tools index exposes all seven cluster links.
- Actual public-browser layout QA passed all seven pages at 390 and 1440 px (14 combinations) with Header, Footer, H1, one JSON-LD block, GA4, correct canonical, loaded stylesheets, zero broken images, zero visible markup leakage, and zero document-level horizontal overflow.
- Public functional QA passed all six Tools with the committed sample/default inputs and expected headline outputs: Statement `US$1,404.24`; Reconciler `1 review flag`; Tiered `US$1,854.00`; Sublicense `1 review flag`; Reserve `US$3,360.00`; Schedule `2 timing flags`.
- Public mobile navigation opened at 390 px with the correct expanded state and zero overflow. Exercised production console warnings/errors: 0.
- Public regression QA passed Home, Tools, existing Board Game Royalty Calculator, Board Game Balance Test Analysis, Distribution & Royalties Guide, Card Sizes Reference, About, Contact, and Privacy at 390 and 1440 px (18 combinations) with Header/Footer/H1, zero broken images, zero markup leakage, and zero horizontal overflow.
- Remaining issue: no functional or deployment defect remains in this release. Search demand and discovery performance still require dated GSC/Bing/GA4 evidence; do not infer rankings or traffic from successful deployment.
- Final release status: **GO cluster shipped and production-verified.** Before expanding toward rights administration, crowdfunding payout reconciliation, editorial QA, or sustainability tooling, measure URL-level impressions, queries, clicks, CTR, engagement, and repeat use for this cluster.

## 2026-08-31 - Royalty Returns Reserve Rollforward field alignment repair

- User production visual QA reported an alignment defect in `https://tabletopmakerlab.com/tools/royalty-returns-reserve-rollforward.html`, limited to the left `Period values` two-column form.
- Root cause: the first, second, and third rows used content-driven `.field` grid items while the `%` rate control was nested inside its `<label>`. Ordinary fields used sibling `label → input → helper` content, but the rate field made its label include the control; wrapped labels/helpers could therefore move an individual input. The suffix control's inner content box also sat 1 px inside the wrapper border by design, making it unsuitable as the row-alignment reference.
- Fix scope is intentionally narrow: only the target page now marks its form grid as `.reserve-period-fields`, only that form moves the rate control out of its label into a sibling control, and only `assets/css/royalty-close.css` receives scoped desktop `label / control / support` tracks. No global `.field`, other royalty form, calculation logic, SEO, sitemap, homepage, footer, badge, or backlink content changed.
- Desktop `>=821px`: labels reserve up to two lines, controls occupy a common 42 px row, and helpers occupy a third row. At 1440, 1280, 1024, and 900 px, measured Row 1 (Currency/Opening), Row 2 (Earned/Holdback), and Row 3 (Returns/Release) control top, bottom, and outer-height deltas were all `0px`. The holdback wrapper outer control is 42 px, matching ordinary inputs; its 40 px input/suffix content remains symmetrically inside the 1 px outer border.
- Mobile `<=820px`: this page's form alone becomes a single column and removes the desktop grid-row reservation. At 768 and 390 px labels, controls, and helpers flow naturally; full-width controls, `%` suffix, action buttons, and horizontal document overflow were verified (`0px`).
- Functional regression: default/repeated calculation remained `US$3,360.00`; representative `USD / 1200 / 3600 / 15% / 420 / 222` produced settlement `US$3,282.00`, opening `US$1,200.00`, used `US$420.00`, closing `US$1,098.00`; invalid release correctly reports the remaining-reserve error; Reset restored Ready/default 300; Copy report reached `Copied`; the existing Print control and `window.print()` handler remain present.
- Static QA before commit: `node --check assets/js/royalty-close-calculators.js`, full `tools/content_audit.py`, canonical/GA4/JSON-LD/duplicate-ID/internal-link checks, and `git diff --check` passed. The target page uses a cache-safe stylesheet reference `royalty-close.css?v=20260831-reserve-align`.
- Deployment next step: commit only the target HTML, scoped royalty CSS, and this record; push main; wait for matching GitHub Pages; then repeat production rect, functional, asset, console, and HTTP checks.

### Deployment confirmation

- Implementation commit `bb6f9db6213bdb2e13a622ca2b2e1599ced88b34` (`Align royalty reserve form fields`) was pushed to `origin/main`. GitHub Pages run `33352914529` (`https://github.com/canghun13/tabletopmakerlab/actions/runs/33352914529`) completed successfully for that SHA at 2026-08-31 03:10:03 UTC.
- Public target HTML returned 200 and matched the committed page exactly after line-ending normalization. The cache-busted public CSS returned 200, contains the scoped rule, and the actual browser loaded `royalty-close.css?v=20260831-reserve-align`.
- Production rect QA: at 1440, 1280, 1024, and 900 px, Row 1/2/3 control top, bottom, and outer-height delta are each `0px`; the `%` wrapper outer height is 42 px and its content/suffix are symmetrically inset by the wrapper's 1 px border. At 768 and 390 px the form has one grid column, page overflow is 0, and Header/Footer are present.
- Production functional QA passed the representative 222-release result (`US$3,282.00`; closing reserve `US$1,098.00`), default/repeated result (`US$3,360.00`), invalid-release error, Reset, Copy report (`Copied`), visible Print control, and the intentionally local working-table scroll. Production console warnings/errors and broken images were 0. Canonical, GA4, JSON-LD, and favicon remain present.
- Final status: **production alignment defect fixed and verified.**

## 2026-09-08 - New workflow discovery and Board Game Crowdfunding Marketing Analytics cluster (GO)

### Starting state and exclusion boundary

- Repository root: `C:\Users\song\Documents\tabletopmakerlab`; remote: `https://github.com/canghun13/tabletopmakerlab.git`; branch: `main`.
- Started from clean `main` at `7fba9ffea9994b2dca8229f96e8c75c03dfa7372`. Local `HEAD`, `origin/main`, and live `refs/heads/main` matched after fetch and `git pull --ff-only`; ahead/behind was `0/0`.
- Starting inventory: 94 public sitemap URLs, 96 repository HTML files including two partials, and 70 files in `tools/` including the Tools index and existing cluster hubs.
- Read the complete README and handover before discovery. Excluded every implemented workflow plus all prior GO, HOLD, REJECT, MERGE, and NO-GO families. This included Playtesting & Rulebook Validation, Game Data Integrity & Release QA, Tabletop Art Asset Handoff, Board Game Balance Test Analysis, Board Game Royalty Reporting & Reconciliation, the complete 40-family Balance discovery, and complete 60-family Royalty discovery.
- Hard exclusions also covered fulfillment/cartons, publisher pitch/submission, conventions, manufacturing timelines/approvals/inspection, prototype cutting/materials/assembly, retail/wholesale, card collation, footprint/setup, prepress/dielines, accessibility, localization, safety/regulatory, campaign/scenario QA, constrained setup generation, reviewer/demo-copy operations, iconography, education, feedback collection/forms, digital tabletop packaging, onboarding/player aids, PnP packaging, photography/campaign media production, organized play, companion apps, 3D parts, replacement service, economy/map/turn-order analysis, rights administration, payout reconciliation, editorial QA, and sustainability scenarios.
- Recent candidates reused: **NO**. The completed Royalty Returns Reserve Rollforward alignment repair was not reopened. The homepage and user-managed footer/badge/backlink area were not edited.

### Stage A - 50 genuinely new workflow/search families

The broad pass looked beyond calculators and screened each family for a distinct user decision, repeat use, observable problem intent, static implementation, competition, and internal overlap. These were new discovery families rather than renamed prior candidates:

1. Crowdfunding prelaunch audience scenario planning.
2. Kickstarter follower acquisition trend analysis.
3. Crowdfunding conversion-funnel diagnosis.
4. Kickstarter referral-channel performance comparison.
5. Live crowdfunding funding-pace tracking.
6. Tabletop launch-email sequence performance analysis.
7. Preorder waitlist-to-order conversion analysis.
8. Campaign landing-page experiment result comparison.
9. Prelaunch reservation-quality analysis.
10. Paid-versus-organic campaign audience-mix analysis.
11. Campaign-update response-window analysis.
12. Cross-promotion referral result reconciliation.
13. Tabletop influencer campaign performance analysis.
14. Creator community growth-velocity analysis.
15. Newsletter acquisition-cohort analysis.
16. Social content experiment result comparison.
17. Campaign source-name and UTM governance checking.
18. Marketing spend pacing against an entered budget.
19. Cross-list audience-overlap estimation.
20. Campaign attribution-completeness analysis.
21. Comparable-title feature-positioning matrices.
22. Manual comparable-title price-band analysis.
23. Board-game price-sensitivity survey analysis.
24. Board-game concept preference-test analysis.
25. Purchase-intent confidence analysis.
26. Audience-segment response comparison.
27. Theme-appeal survey analysis.
28. Box-cover thumbnail-test analysis.
29. Board-game title/name preference-test analysis.
30. Tagline and campaign-message comprehension analysis.
31. Reward-preference survey analysis.
32. Preorder intent-to-deposit conversion analysis.
33. Tabletop press-coverage inventory and deduplication.
34. Review-score distribution analysis for publishers.
35. Earned-media reach-assumption comparison.
36. Coverage-type and publication-mix analysis.
37. Campaign mention-timing impact comparison.
38. Published media-link health checking.
39. Post-release support-ticket category trending.
40. Rule-question frequency analysis after release.
41. Production-batch complaint signal analysis.
42. Board-game return-reason mix analysis.
43. Customer-support response-time analysis.
44. Customer satisfaction follow-up analysis.
45. Product-review theme coding and trend analysis.
46. Promotional-code redemption mix analysis.
47. Backer upgrade/downgrade movement analysis.
48. First-time versus returning backer mix analysis.
49. Cross-campaign audience-retention analysis.
50. Campaign source-cohort cancellation/refund analysis.

Weak families were removed here when they reduced to a generic checklist, required a proprietary live database, depended on account-backed state, or reproduced an existing site's final decision. The count does not include the previously excluded families.

### Stage B - 12 mid-validation candidates

| Candidate | Demand / workaround / SERP | Independent depth and fit | Decision |
| --- | --- | --- | --- |
| Crowdfunding Audience & Campaign Analytics | Kickstarter and BackerKit expose campaign dashboards, while creators still share follower logs, ROAS sheets, campaign projection sheets, and requests for custom reporting. | Five different campaign-stage decisions; local CSV; user-set rules; no live API. | **DEEP** |
| Prelaunch Reservation & Waitlist Quality | Reservation, email, and follower conversion questions recur before launch. | Two or three strong analyses, but naturally belongs inside the broader audience/funnel workflow. | MERGE into finalist |
| Tabletop Launch Email Performance | Creators compare opens, clicks, sign-ups, and backers across launch emails. | Technically easy, but email providers already calculate the core rates and retain authoritative delivery data. | **DEEP** |
| Paid / Organic Content Experiment Analysis | Creators compare acquisition sources and creative variants in spreadsheets. | Useful but generic; channel attribution and funnel stages are stronger inside the winner. | MERGE into finalist |
| Influencer & Cross-Promotion Performance | Custom referral tags make partner results measurable, and creators ask how to reconcile tagged pledges. | One strong comparator plus payout/CRM tasks that overlap excluded operations. | **DEEP** |
| Board Game Concept-Test Analytics | Market uncertainty and expensive research access produce creator questions and manual surveys. | Static survey analysis is feasible, but value depends on sample design and approaches prior feedback-analysis territory. | **DEEP** |
| Board Game Price-Sensitivity Analysis | Pricing and acceptable-value questions recur during product and campaign research. | One statistically useful tool; other pages would reuse generic survey methods or existing margin/pricing tools. | HOLD |
| Comparable-Title Positioning | Creators use BGG/manual sheets to compare playtime, complexity, features, and price. | Manual input is feasible, but data-backed value is owned by current catalog tools and a four-tool cluster is artificial. | HOLD |
| Tabletop Press-Coverage Measurement | Board-game publishers document large outreach spreadsheets and coverage tracking. | Meaningful coverage discovery needs current outlet/search data; operational side overlaps reviewer/demo-copy exclusion. | **DEEP** |
| Post-Release Support Intelligence | Ticket, rule-question, return, and batch-complaint rows can expose recurring release issues. | Four local analyses exist, but support systems own state and the replacement/defect decisions overlap existing scope. | **DEEP** |
| Community Growth & Engagement Analytics | Discord/social/newsletter communities are monitored repeatedly before launches. | Platform exports differ and generic social analytics competition is strong; tabletop-specific output is limited. | REJECT |
| Campaign Update Response Analysis | Creators inspect pledge changes after announcements and updates. | Correlation is feasible, but timing confounding makes a stand-alone verdict unsafe; one module is insufficient for a cluster. | REJECT |

### Stage C - five deep-validation finalists

| Finalist | Workflow and repeat use | Demand / long-tail / competition | Tool depth, implementation, overlap | Decision |
| --- | --- | --- | --- | --- |
| **Board Game Crowdfunding Audience & Campaign Analytics** | A tabletop creator plans audience scenarios, logs acquisition by source, diagnoses funnel stages, compares attributed channels, and checks live funding pace from prelaunch through campaign close. The data changes daily and across every campaign. | Repeated queries include `Kickstarter followers needed`, `Kickstarter follower tracker spreadsheet`, `crowdfunding conversion funnel`, `Kickstarter referral tracking`, `Kickstarter ROAS`, and `Kickstarter funding projection`. Kickstarter's dashboard supplies daily/hourly pledges and referrers but explicitly omits referral-tag clicks; BackerKit supplies account/campaign dashboards; BackerTracker and Kicktraq cover live projection; Prelaunch Club supplies a Google Sheet; generic ROI calculators cover only broad funnel math. The reviewed free results did not combine all five creator jobs in a no-account, browser-local tabletop workbench. | Five independent tools with different inputs and final actions; deterministic arithmetic; pasted CSV; creator-set conversion ranges/rate floors; no external API, proprietary data, legal judgment, or universal benchmark. Distinct from existing campaign cost/margin/profit calculators because it analyzes audience and performance evidence. | **GO** |
| Board Game Market & Concept-Test Analytics | Designers test concepts, purchase intent, messages, themes, and segments before committing to a product. | Community questions show inaccessible market data and survey workarounds; professional tools such as SurveyMonkey, Kantar, and research services are strong. Exact board-game tool intent is sparse. | Three strong analyses survived. Sample design, respondent quality, and prior feedback-analysis adjacency weaken independent-site value. | HOLD |
| Tabletop Launch Email & List Analytics | Creators review acquisition, engagement, clicks, and backer conversion for repeated launch sequences. | Board-game marketing discussions show the workflow, but Mailchimp-style providers own delivery/open/click data and generic email calculators are abundant. | Static export analysis is possible, but source schemas vary and four pages would split one email report into thin variants. | REJECT |
| Tabletop Press & Partner Coverage Measurement | Publishers track outlet pitches, coverage, link status, and partner performance for launches. | Board-game sources explicitly describe sizable spreadsheets; Signalfy and other PR/contact systems provide live discovery, classification, and tracking. | The useful gap requires live web/outlet data or CRM state. The static remainder overlaps previously excluded reviewer/demo-copy operations. | REJECT |
| Post-Release Support Issue Intelligence | Publishers repeatedly review ticket categories, rule questions, response time, returns, and batch signals after release. | Support platforms and publisher ticket flows validate need, but exact board-game analysis queries are weak. | Local CSV is feasible, but meaningful state belongs in a helpdesk and the strongest actions overlap replacement service, defect reserve, rulebook validation, and manufacturing inspection exclusions. | REJECT |

### Winner and hard-gate rationale

- **Winner: Board Game Crowdfunding Audience & Campaign Analytics.** It passed all hard gates: observable problem/search demand, multiple long-tail entry points, recurring daily workflow, a fragmented free SERP, five natural independent Tools, no duplicate final task, strong creator-workbench fit, deterministic browser implementation, low data/maintenance/safety risk, user-controlled review rules, evergreen arithmetic, actionable outputs, and a reason to use the site independently of Kickstarter or BackerKit.
- Existing Crowdfunding calculators answer cost, margin, subsidy, stretch-goal, add-on, break-even, and profit-scenario questions. This cluster answers how much audience the creator has, how it is growing, where measured conversion leaks, which attributed sources justify review, and whether actual daily funding is keeping pace. No existing formula or page was changed.
- No conversion rate, success probability, advertising threshold, attribution quality, or funding outcome is supplied as a universal fact. Users enter all scenario rates and review floors. The live pace tool labels its result as a linear run-rate checkpoint, not a campaign-success forecast.
- Bing Keyword Research used: **NO**. GSC/GA4 exports were not present and were not treated as a release gate.

### Released scope

- Hub: `/tools/board-game-crowdfunding-marketing-analytics.html`.
- Tool 1: `/tools/kickstarter-prelaunch-audience-planner.html` — converts separate audience pools and entered low/high conversion ranges into launch-day backer and funding scenarios.
- Tool 2: `/tools/kickstarter-follower-growth-tracker.html` — summarizes daily follower acquisition, source mix, spend, cost per follower, and remaining pace to an entered target/date.
- Tool 3: `/tools/crowdfunding-conversion-funnel-analyzer.html` — validates non-increasing channel stages, calculates four stage rates, and identifies the first stage below creator-entered floors.
- Tool 4: `/tools/kickstarter-referral-performance-comparator.html` — compares tracked clicks, backers, pledged value, spend, entered delivery cost, acquisition cost, pledged/spend ratio, and limited contribution by source.
- Tool 5: `/tools/crowdfunding-funding-pace-calculator.html` — validates cumulative daily records and calculates daily changes, recent pace, required pace, and a transparent linear finish checkpoint.
- Added `assets/js/crowdfunding-analytics.js`, cluster-only `assets/css/crowdfunding-analytics.css`, deterministic `tools/crowdfunding_analytics_fixtures.js`, and reusable DevTools browser harness `tools/crowdfunding_analytics_browser_qa.mjs`.
- Updated only the Tools index, sitemap, llms.txt, content audit script's calculator-script recognition, and this handover outside the new cluster. The audit change accepts the new `analytics.js` naming and explicitly recognizes the non-interactive collection Hub; it does not weaken metadata, link, schema, H1, ID, or orphan checks.
- No Guide or Reference page was added because each Tool already contains its method, limitations, interpretation, and next workflow link. Final local inventory is 100 public sitemap URLs and 102 repository HTML files including two partials.

### Research evidence checked 2026-09-08

- Platform behavior: `https://help.kickstarter.com/hc/en-us/articles/115005135494-Where-can-I-track-my-project-s-progress`, `https://help.kickstarter.com/hc/en-us/articles/115005138933-How-do-I-create-a-custom-referral-tag-and-track-referral-stats`, `https://updates.kickstarter.com/new-tools-to-help-creators-market-their-projects/`, and `https://help.backerkit.com/article/739-how-to-track-visits`.
- Spreadsheet/manual workflow: `https://prelaunch.marketing/products/kickstarter-follower-tracking-sheet`, creator discussions at `https://www.reddit.com/r/BoardgameDesign/comments/t1uyk9`, `https://www.reddit.com/r/BoardgameDesign/comments/127mamp`, `https://www.reddit.com/r/kickstarter/comments/1jforrp`, and `https://www.reddit.com/r/kickstarter/comments/1vtnito`.
- Competitors/alternatives: `https://www.backerkit.com/launch`, BackerTracker's current Chrome listing, `https://kicksonar.com/`, `https://backerbench.com/`, Kicktraq discussions, and generic funnel/ROI calculators. These established feature boundaries; no proprietary benchmark was copied.
- Other finalists: `https://www.surveymonkey.com/product/launchpad/concept-testing/`, `https://www.kantar.com/marketplace/solutions/innovation-and-product-development/concept-testing/`, `https://signalfy.app/`, `https://www.backerkit.com/blog/166-landing-a-game-review-advice-from-an-editor-and-a-game-designer/`, and current publisher missing/damaged-parts support pages.

### Local QA completed before commit

- Static/content: bundled Python ran `tools/content_audit.py` across all 100 public pages with no reported issue. All six new pages have a title, description, robots, canonical, Open Graph URL, GA4 `G-V25YKRCX01`, favicon, one H1, one page-specific static JSON-LD block, valid internal targets/anchors, and sitemap membership. Canonical, Open Graph, and primary JSON-LD URLs match. Sitemap XML parses with 100 unique URLs.
- JavaScript and fixtures: `node --check assets/js/crowdfunding-analytics.js` passed. `tools/crowdfunding_analytics_fixtures.js` passed quoted comma/quote parsing, malformed row shape, unclosed quote, audience range rules, follower boundary/invalid counts, funnel monotonicity, referral negative contribution, pace arithmetic, and cumulative-decrease rejection.
- Local actual-browser responsive QA used installed Edge 152 in an isolated headless profile via the Chrome DevTools Protocol and the unique static origin `http://127.0.0.1:48951`. All six new pages passed at 390, 768, 900, 1024, 1280, and 1440 px with results open: 36 combinations. Home, Tools, Board Game Balance Test Analysis, and Campaign Profit Scenario passed at 390/1440: eight regression combinations. Total browser layout checks: 44.
- Every new Tool passed its default sample, a second normal case, a boundary case, empty data, invalid/conflicting data, repeated submit, Reset, result/error state, Copy, and Print click. The shared parser fixtures cover malformed quoted CSV. Copy initially exposed five unhandled clipboard-permission page errors; the final implementation catches permission failure and provides a safe fallback. With the QA origin granted clipboard permission, all five Copy controls reached `Copied`.
- Final browser totals: console errors `0`, console warnings `0`, page errors `0`, observed internal asset failures `0`, document-level horizontal overflow `0`, and visible `.html">`/markup leakage `0`. Mobile navigation opened at 390 px with `aria-expanded=true` and no overflow. Mobile Hub and desktop populated Funding Pace screenshots were visually inspected; labels, cards, controls, result panel, table containment, and typography remained readable.
- No existing shared site/calculator CSS or existing calculator logic was changed. The homepage and user-managed badge/backlink area remained outside the diff.

### Deployment next step

- Commit and push this single cluster, wait for the matching GitHub Pages run, then verify all six public HTML responses, production assets and partials, committed-versus-deployed source, public sitemap, representative production functionality, 390/1440 production layout, mobile menu, console warnings/errors, page errors, and internal asset failures. Record exact implementation/final SHAs and final remote state below before calling the release complete.

### Deployment confirmation

- Implementation commit `2d13b3d7b5d74d574c0f4a9a9ecfdef3f41cc545` (`Build crowdfunding marketing analytics tools`) was pushed to `origin/main`. GitHub Pages run `34198508447` (`https://github.com/canghun13/tabletopmakerlab/actions/runs/34198508447`) completed successfully for that exact implementation SHA at 2026-09-08 07:17:09 UTC.
- Public HTTP verification returned 200 for the Hub, all five calculators, cluster CSS/JS, shared site/calculator CSS, shared site JS, Header/Footer partials, favicon, Tools index, sitemap, and llms.txt. Every deployed cluster HTML response matched its committed source exactly after CRLF/LF normalization and retained its canonical, page-specific static JSON-LD, and GA4 `G-V25YKRCX01`.
- W3C Nu Validator checks against all six deployed cluster URLs reported zero HTML errors. Informational messages were four on the Hub and one on each calculator; none was a validation error.
- Actual production-browser QA repeated the full 44 responsive layout combinations: all six cluster pages at 390, 768, 900, 1024, 1280, and 1440 px with calculator results open, plus Home, Tools, Board Game Balance Test Analysis, and Campaign Profit Scenario at 390/1440. Header/Footer/H1, stylesheets, images, visible markup, result containment, tables, and document width passed throughout.
- Public functional QA repeated every calculator's default sample, second normal case, boundary case, empty data, invalid/conflicting data, repeated submit, Reset, Copy, and Print click. All five Copy controls reached `Copied`; the mobile menu opened at 390 px with `aria-expanded=true` and no overflow.
- Production browser totals: console errors `0`, console warnings `0`, page errors `0`, internal asset failures `0`, document-level horizontal overflow `0`, and visible `.html\">`/markup leakage `0`. The production mobile Hub and populated desktop Funding Pace screenshots were visually inspected with no text clipping, overlap, broken menu, or card/button/table layout defect.
- Remaining issue: no implementation, validation, runtime, or deployment defect remains in this cluster. Search demand and organic performance still require dated GSC/Bing/GA4 evidence after indexing; successful deployment is not evidence of rankings or traffic.
- Final release status: **GO cluster shipped and production-verified.** Keep the existing HOLD/REJECT decisions closed until new evidence changes a hard gate, and measure URL-level impressions, queries, clicks, CTR, engagement, and repeat use before extending this workflow.

## 2026-09-11 - Google crawl and indexing architecture diagnostic (NO-CHANGE)

### Starting state and indexing signal

- Repository root: `C:\Users\song\Documents\tabletopmakerlab`; branch: `main`; remote: `https://github.com/canghun13/tabletopmakerlab.git`.
- Started from clean `main` at `f5a42a6d7f838329605990ca622b823fea1dba55`. Local `HEAD`, `origin/main`, and live `refs/heads/main` matched after fetch and `git pull --ff-only`; ahead/behind was `0/0`.
- Current inventory is 100 public HTML pages in the root, `tools/`, `guides/`, and `reference/`; `sitemap.xml` contains the same 100 unique public URLs. The repository also contains two non-public partial HTML files.
- No current Search Console CSV/XLSX/ZIP export was found in the repository, supplied attachment, or accessible common export locations. The latest available signal is therefore the user-supplied 2026-09-11 observation: `Discovered - currently not indexed` approximately `48`, `Crawled - currently not indexed` effectively `0`, with the reported history `22 → 29 → 35 → 41 → 48`. An affected-URL list, oldest first-detected date, and per-URL last-crawl values were not available and were not inferred.
- The count increases correspond in size to several recent cluster releases, but without the Search Console URL list that is correlation only. No backlog-vs-non-backlog depth or inbound-link average is claimed.

### Indexability, sitemap, and production HTTP diagnostic

- Parsed the sitemap successfully: 100 URLs, 100 unique, zero missing local public files, zero duplicate locations, zero sitemap/canonical mismatches, zero duplicate canonicals, zero missing robots meta directives, zero `noindex`, and zero duplicate IDs.
- The sitemap has no `<lastmod>` values. This was retained because the repository has no reliable per-page significant-change date generator. No fake build date or blanket current date was added. Google documents that `lastmod` is useful only when consistently accurate and reflects a significant page change: `https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap`.
- Production requested all 100 sitemap URLs with cache bypass: 100/100 returned HTTP 200, `text/html; charset=utf-8`, directly from `GitHub.com`; zero unexpected redirects, zero canonical mismatches, zero `noindex`/`X-Robots-Tag` blocks, and zero deployed-vs-committed source mismatches after CRLF/LF normalization.
- `robots.txt` and `sitemap.xml` returned 200 from the canonical apex host. `robots.txt` allows all crawlers and names the canonical sitemap. The deployed sitemap exactly matched the committed source.
- URL variants are coherent: HTTP and `www` permanently redirect to `https://tabletopmakerlab.com/`; `/tools` permanently redirects to `/tools/`; canonical directory URLs return 200; a trailing slash after an `.html` filename returns a true 404. `/index.html` returns 200 but self-identifies the root canonical, while internal links and the sitemap consistently use `/`.
- A limited Googlebot-user-agent comparison on Home, Tools, the current Crowdfunding Analytics Hub, and two current Tools returned the same 200 committed HTML, self-canonical, `index,follow`, and source anchors as the ordinary requests. This verifies response parity only; it is not represented as a verified Google crawl.

### HTML-anchor crawl graph

- Built a graph from the 100 committed public response files using only real `<a href>` internal links. Source-response graph: 489 unique directed edges, median three unique inbound pages, and no Tool URL orphan.
- Homepage source-response depth distribution: depth 0 = 1, depth 1 = 5, depth 2 = 84, depth 3 = 3, depth 4 = 4, unreachable = 3. Every Tool page is at depth 1 or 2 from Home; the depth 3/4 pages are Reference resources reached through links from Tools/Guides because the common Reference navigation is partial-loaded.
- Tools-hub source-response distribution: depth 0 = 1, depth 1 = 75, depth 2 = 5, depth 3 = 16, unreachable = 3. More importantly, every one of the other 75 `tools/*.html` pages is a direct HTML anchor from `/tools/`; the Hub is not hiding Tools behind JavaScript or relying on sitemap discovery.
- The Tools index is semantically grouped into named sections and is 23,217 bytes, not an unusually large crawl document. It provides 75 canonical Tool/cluster anchors in the initial HTML response. Google states there is no fixed ideal link count and recommends standard `<a href>` links, which this page uses: `https://developers.google.com/search/docs/crawling-indexing/links-crawlable`.
- Source-response orphans: About, Contact, and Privacy only. These pages intentionally receive their site links from the shared JavaScript-loaded Header/Footer partials. With the rendered partial links included, orphan count is zero and Home depth becomes 0 = 1, 1 = 9, 2 = 90. Google documents that JavaScript-inserted links are crawlable when they become standard `<a href>` elements: `https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics`.
- Source-response near-orphans, defined strictly as one unique inbound public page: 22. They are older individual calculators plus older Guide/Reference resources. None belongs to the newest Crowdfunding Audience & Campaign Analytics cluster. The cluster Hub has six source inbound pages; its five Tools each have two to five source inbound pages (average 3.6), are direct from Tools, are depth 2 from Home, link back to the Hub, and link to one or two meaningful sibling/next-workflow Tools.
- All current major cluster Hubs are direct anchors from Tools and directly link their Tools. Data Integrity, Art Handoff, Balance Analysis, Royalty Reporting, and Crowdfunding Analytics Tools link back to their cluster Hub. Four older Playtesting Tools do not directly link back to the Playtesting Hub, but each remains directly linked from Tools and has four to six source inbound pages; without a matching backlog URL list this inconsistency is not evidence of the reported crawl backlog and does not pass the modification gate.
- JavaScript-only discovery affects only the three core/legal pages above, not any Tool or recent cluster. Every production HTML response contained at least one source anchor; the Tools response contained 76 source anchors including non-Tool navigation.

### Crawl friction, validation, and browser QA

- Public HTML ranges from 1,837 to 23,217 bytes. The largest JavaScript file is 33,948 bytes and the shared site partial/navigation script is 4,590 bytes. No large bundle, redirect chain, authentication gate, render failure, broken internal asset, or server-error pattern was found.
- `tools/content_audit.py` completed across all 100 public pages with no reported metadata, canonical, H1, schema, target, anchor, duplicate-ID, calculator-script, or rendered-partial-aware orphan issue. All 13 production JavaScript files passed `node --check`; sitemap XML and all 102 repository HTML files parsed successfully; `git diff --check` passed.
- W3C Nu Validator checked all 100 production URLs. Ninety-nine pages had zero HTML errors. The Homepage has four pre-existing conformance errors inside the explicitly protected user-managed badge area: three `height="36px"` HTML attributes and one extra closing `div`. The browser repairs the tree, the raw crawl anchors precede and survive the area, and the complete rendered sweep passed. These items are not connected to Tool discovery/backlog and changing them would violate the protected badge-area instruction, so they were recorded but not modified.
- Installed Edge rendered all 100 production pages at 1024 px. Tools, the current Crowdfunding Analytics Hub, and its representative Audience Planner additionally passed at 390, 768, 900, 1024, 1280, and 1440 px (18 combinations). Total browser checks: 118; Header/Footer failures 0, internal asset failures 0, console errors 0, console warnings 0, page errors 0, horizontal-overflow failures 0. The mobile Tools menu opened at 390 px with five visible links, `aria-expanded=true`, and zero overflow.

### Decision and observation condition

- Decision: **NO-CHANGE — technical architecture defect not found; continue observation.** The reported state means Google has discovered the URLs but has not crawled them yet; Google's own Page Indexing documentation distinguishes that state from `Crawled - currently not indexed`: `https://support.google.com/webmasters/answer/7440203`.
- The modification hard gate was not met. A backlog-specific structural cause cannot be established without affected URLs; the current repository objectively exposes every Tool through a direct Tools-hub anchor and every Tool is within two source-response clicks of Home; production access, indexability, canonicalization, sitemap, rendering, and assets are healthy; and no candidate change improves navigation without becoming speculative SEO link manipulation.
- Production page/code/title/H1/meta/content changes: `0`. New pages: `0`. Sitemap and `lastmod`: unchanged. Homepage, Header/Footer, calculator logic, and the user-managed badge/backlink area: unchanged.
- Crawl-priority interpretation: the current evidence is compatible with low host/site crawl demand or Google scheduling, but does not prove a specific Google-side cause, server-capacity decision, or content-quality judgment. GitHub Pages served all tested traffic reliably, and sitemaps are discovery hints rather than crawl/index guarantees.
- Reopen this diagnosis when a dated Page Indexing export includes the affected URL list plus first-detected/last-crawl fields, or when production begins returning errors, redirects, canonical divergence, robots blocks, or missing HTML anchors. At that point join exact backlog URLs to this graph and compare their depth/inbound profile with indexed controls before changing links. Also revisit if the same older URL cohort remains while newer releases accumulate, not merely because the aggregate count changes.

## 2026-10-01 - Weekly growth review and Components unit-label repair (FIX)

- Starting local HEAD, origin/main and actual remote main were all `ad9cfc20524125a26f8528b95154f1bddd156134` on clean `main`. Actual remote checked before fetch; `git pull --ff-only origin main` was already up to date; ahead/behind `0/0`.
- Used all five current-session attachments: GSC Performance ZIP, GSC Coverage Drilldown ZIP, Bing Page Traffic CSV, Bing Keyword CSV, and GA4 `사용자_행동.csv`. All accessible. No report-folder search, environment install or source-report edit. Detailed metrics, limitations, candidates and QA: `research/weekly-growth-review-2026-10-01.md`.
- GSC daily range 2026-07-22 through 2026-09-28: 0 clicks, 194 impressions, 0% CTR; recent seven days 0 impressions vs previous seven 1; recent 28 days 8 vs previous 28 days 23. Query table has 45 exported queries; leading families are Kickstarter fees/pricing/costs and card/dice probability. Full-period page ranks are not weekly movements.
- Coverage chart through 2026-09-21: Discovered-not-indexed 54, unchanged since September 5; affected table contains 54 URLs. This replaces the prior provisional user observation of 48 for these report dates. Crawled-not-indexed/indexed counts were not supplied; do not repeat the earlier near-zero observation as a confirmed current count. All last-crawl fields are `1970-01-01` sentinel values; first detected/oldest backlog unavailable.
- The new URL-list join to the unchanged source-anchor graph finds 53 backlog URLs at Home depth 2 and one at depth 3 (average 2.0185); average inbound 4.2963; zero orphan/unreachable; all 49 backlog Tool/Hub URLs are direct from Tools. Non-exported URLs are not assumed indexed. No new crawl architecture defect established, and no repeated all-URL production crawl audit or speculative link change.
- Bing export periods are absent. Page totals 131 impressions/4 clicks across 28 pages; keyword totals 133/4 across 84 keywords are retained separately. Cards per Sheet 17 impressions/1 click/position 5.18; Playtesting Hub 19/0/3.79; Rulebook Sections 12/0/3.42; Exploding Dice 6/2/5.33. Tiny samples do not justify title/meta/function upgrades.
- GA4 range 2026-09-03 through 2026-09-30: 26 active/24 new users, 125 events, 13.27 seconds average engagement. Source table has DuckDuckGo organic 2 active users/2 sessions, twelve.tools 1/2, ChatGPT 1/3; Google/Bing organic rows absent, not independently proven zero. Direct 21 active users and Singapore 13 may include QA/automated traffic; no popularity or bot attribution made. This session's browser QA suppresses analytics transport while retaining snippet-presence checks.
- Weekly decision: **FIX — technical defect corrected**, one closely related Components label issue. Public Edge reproduced `夷?millimetres` in all five original Components input headings, and each public HTML response matched the stored source. Historical commit `b60b8d72fac6af6737e000cee1bf52faa64aff18` introduced that exact replacement in an already-corrupted separator. The stored static text, not response charset or deployment, is the cause.
- Minimal repair: replace the corrupted separator with ASCII `(millimetres)` in Box Size Estimator, Sleeved Card Stack, Component Volume, Punchboard Yield and Cards per Sheet. Exactly five text-line substitutions. No calculation/validation logic, CSS/JS, title/H1/meta/schema, URL, sitemap/lastmod, shared partial or protected homepage/badge/backlink change. Public inventory remains 100 URLs, 69 interactive Tools, six workflow Hubs and the Tools index.
- Existing-growth candidates reviewed: Cards per Sheet, Playtesting/Rulebook, Reroll. No sufficiently evidenced content/function upgrade takes priority over this reproducible display defect. Expansion branch not entered; latest cluster/Rulebook upgrade and all previous exclusion/HOLD/REJECT/NO-GO boundaries remain unchanged.
- Local QA: full content audit reports no issue; five targets at 1440/1280/1024/900/768/600/480/390 (40 combinations), Tools/Rulebook at 1440/390 (4 regressions), actual screenshots/geometry/result states, corrected units, Header/Footer and mobile menu pass. Console errors/warnings, page errors, internal asset failures, overflow, off-screen controls, H1/header overlap and visible markup leakage all 0.
- Representative Cards per Sheet independent arithmetic: default 36 normal/42 rotated, 42 selected and 9 sheets for 360 cards; A4 without allowances 9 selected; zero demand 0 sheets. Repeat, Reset, Copy and Print-handler dispatch pass. New fixture suite and unrelated invalid-input redesign were not introduced for a text-only repair.
- All 13 production JavaScript files pass `node --check`; the five affected pages each retain one parseable static JSON-LD and zero duplicate IDs; sitemap XML retains 100 unique URLs; `git diff --check` passes.
- Remaining observation: backlog is still present and its Google-side scheduling cause is unproven. Separately observed legacy Reroll copy contains corrupted apostrophes; protected homepage badge validation defects remain as previously documented. Neither was folded into this Components repair.
- Deployment next step: commit/push the five HTML substitutions and this weekly record, wait for matching Pages, repeat production source/layout/function checks, then append exact implementation/deployment evidence below. Final documentation SHA is available via `git log -1`; do not fabricate a self-referential commit SHA inside its own content.

### Deployment confirmation

- Implementation commit `6952d711f408302a1a3de171fb578359ef1f4970` (`Fix corrupted component input unit labels`) pushed to main; actual remote main SHA verified. GitHub Pages run `36823975580` (`https://github.com/canghun13/tabletopmakerlab/actions/runs/36823975580`) completed successfully for this exact SHA.
- Deployed HTML on all five targets returned 200 and matched committed source after line-ending normalization. Corrected input units were present in the actual production DOM. Self-canonical, one parseable static JSON-LD block, GA4 and zero duplicate IDs verified; W3C Nu Validator errors 0 on all five pages (one informational message each).
- Public robots/sitemap/Header/Footer/favicon returned 200 and matched committed source. Sitemap still has 100 unique URLs. Protected homepage/badge/backlinks, shared code and all calculations are unchanged.
- Production Edge repeated 40 target page/viewport combinations at 1440/1280/1024/900/768/600/480/390 and four Tools/Rulebook regressions at 1440/390. Actual mobile/desktop Cards per Sheet screenshots inspected. Corrected heading, Header/Footer, H1 geometry, input/result containment and finite default output pass; overflow/off-screen controls/markup leakage 0.
- Production default/A4/zero-demand arithmetic, repeat, Reset, Copy clipboard/status, Print-handler dispatch and mobile menu pass. Console errors 0, warnings 0, page errors 0, observed internal asset failures 0. QA suppressed analytics transport to avoid contaminating GA4; snippet existence was still checked.
- Final weekly status: **FIX — technical defect corrected and production-verified**. The documentation-only closing commit follows; retrieve final SHA with `git log -1` or the session final report. Next state: compare the exact 54-URL backlog cohort with a fresh dated export, obtain explicit Bing report periods, and consider the separately recorded legacy Reroll copy issue only as a scoped future maintenance action. No new cluster research or implementation was entered this week.

## 2026-10-09 - Weekly growth review and Reroll prose repair (FIX)

- Start clean `main`: local HEAD/cached origin `56c85ab6122236ebc148f4af2cf0895ee3cf6183`; actual remote checked before fetch `a6df5ef79480d5015d4a1fa1369abaa66bf282b9`. Fetch found 0 ahead/9 behind; safe fast-forward synchronized to actual remote with a clean tree. No existing work discarded.
- Used all five exact user-named current attachments, no report-directory search/source edit/install. Report contents, period limits, comparisons, candidate scores and QA are in `research/weekly-growth-review-2026-10-09.md`; no local report paths recorded.
- GSC daily July 22–October 6: 197 impressions/0 clicks/0% CTR; recent seven September 30–October 6: 3/0 versus previous September 23–29: 0/0. Recent28 7 versus previous28 21 (-66.7%, tiny sample). Exported queries remain 45. Full-period page rows/ranks are not weekly rank movement; dimensional totals remain separate.
- Coverage through October 4: Discovered-not-indexed 54, unchanged since September 5. All 54 distinct affected URLs in sitemap; all last-crawl fields unavailable `1970-01-01`. Current indexed/Crawled-not-indexed counts and exact cohort movement unavailable. Retained September audit/October join baseline; no repeated all-URL crawl or speculative link/lastmod change.
- Bing page/keyword exports each 167 impressions/6 clicks, 33 pages/114 keywords. Prior snapshots 131/4 and 133/4, but reporting periods absent, so not proven weekly growth. Rulebook Reference 21/1, Cards per Sheet 20/1, Exploding Dice 11/2, Reroll 9/0; preserve tiny well-ranking samples.
- GA4 September 11–October 8: 30 active/29 new/170 events/44.2sec engagement. First-user Bing organic2, DuckDuckGo2; sessions Bing4/DuckDuckGo2/ChatGPT2/twelve.tools2. Direct23 active and Singapore8 can include QA/automated traffic; no popularity/bot conclusion. Prior 28-day export overlaps for20 days; aggregate changes are not independent weekly growth. QA suppresses analytics transport.
- Decision **FIX**: separately recorded Reroll corruption reproduced in actual production Edge154 and HTTP source match. Literal `die???success`/`game???exact rules` in committed prose, not a response-charset/deployment mismatch. Two text nodes become `die's success`/`game's exact rules` in the one target HTML file.
- No CSS/JS/formula/validation/input/SEO/title/H1/URL/schema/generator/sitemap/lastmod/partial/homepage/badge/backlink changes. No new page/Hub/Tool/Guide/Reference. Inventory unchanged:100 public URLs,69 interactive Tools,six Hubs,index;102 HTML including partials;13 production JS.
- Growth candidates Reroll/Cards per Sheet/Playtesting-Rulebook reviewed; no content/function upgrade selected. Expansion not entered because priority A takes precedence. Latest Crowdfunding Analytics cluster and Rulebook upgrade plus all previous HOLD/REJECT/MERGE/NO-GO exclusion sets unchanged; no discovery counts fabricated.
- Local QA: content audit100 pages/no issues; all13 JS syntax passes; sitemap100 unique; diff check pass. Installed Edge independent profile used after browser connector setup-refresh failure; no software/system/user-profile change.
- Eight actual target widths1440/1280/1024/900/768/600/480/390 plus Tools/Dice at1440/390 passed; all screenshots inspected. Correct prose, visible finite result, H1/header separation, control/panel containment, mobile stacking/menu, overflow0. Console errors/warnings,page errors,internal asset failures0.
- Functional outputs match captured production-before baseline exactly: default96.10%,2dice80.25%,2dice worst20.99%,required3from2dice0.00%; empty/negative validation,repeat,Reset,actual Copy clipboard,Print-handler/print-media regression pass. Legacy invalid input retains prior finite output; no validation redesign. Native print-dialog pagination not claimed; file parsing not applicable.
- Targeted public health before repair: Home/Tools/Contact/latest Hub/robots/sitemap/internal assets200/source match; no new indexability defect. Technical display repair is needed, crawl-architecture repair is not established. Protected badge validation limitations remain as previously recorded.
- Next: commit/push this one defect repair and weekly record; verify matching GitHub Pages and production-after source/render/function; append exact deployment evidence. Closing documentation SHA is read from final Git state rather than fabricated inside its own contents.

### Deployment confirmation

- Implementation `a4a3f4e8d5bb2c152123f83b4a5a50ca58610322` (`Fix corrupted reroll prose and record weekly growth review`) pushed to main. Matching Pages run [37923751004](https://github.com/canghun13/tabletopmakerlab/actions/runs/37923751004) completed successfully at2026-10-09 11:27:26 UTC.
- Public Reroll HTML200/source match; corrected `die's success` and `game's exact rules` present in actual Edge DOM. Production8 target widths1440/1280/1024/900/768/600/480/390 plus4 Tools/Dice regressions pass; all target screenshots inspected. No overflow/clipping/escaped panel or control; result visible; mobile menu works.
- Production outputs exactly match pre-fix baseline across default/normal2/worst/boundary/empty/negative/repeat/Reset. Actual Copy clipboard and Print-handler/print-media checks pass. Console errors/warnings,page errors,internal asset failures0 each. Native print-dialog pagination not claimed.
- Public Home/Tools/Contact/latest Hub/robots/sitemap and7 internal assets200/committed-source match. Inventory100 public/69 interactive/six Hubs unchanged; protected homepage badges/backlinks/shared partials untouched. This repair does not claim to improve Google indexing or traffic.
- Final status **FIX — shipped and production-verified**. Closing documentation-only commit records this evidence; exact final SHA comes from final git state/session report. Next state: supplied indexing statuses/cohort evidence, explicit Bing periods, organic landing-page/engagement measurements; keep current title/H1/URL and exclusions.

## 2026-10-16 - Weekly growth review and Cards per Sheet validation repair (FIX)

- Starting local HEAD/cached origin `a6df5ef79480d5015d4a1fa1369abaa66bf282b9`, clean main. Actual remote before fetch `42809dd03298d6d68e00c623a4679a8b975b70ba`; safe fast-forward restored October 9 review/Reroll fix and synchronized all refs, ahead/behind0/0, tree clean. Existing work preserved. README/handover/recent research read; Reroll repair was already complete and not reopened.
- Used the exact five current-session attachments only: GSC Performance/Coverage ZIPs dated October16, Bing page/keyword CSVs dated October16, GA4 user-behavior CSV. All accessible; no report-folder search/source edit/install. Full metrics, limitations, candidates, defect and QA: `research/weekly-growth-review-2026-10-16.md`.
- GSC July22–October13:198 impressions/0 clicks/0% CTR; recent7 October7–13=1 versus prior7=3; recent28=5 versus prior28=15. Queries remain45. Main query families/most page ranks unchanged; one new brand impression is not a growth-upgrade signal. Chart/query/page dimensions retain separate totals.
- Coverage through October12:Discovered54, unchanged since September5;54 affected URL rows, all last-crawl dates unavailable `1970-01-01`. Indexed/Crawled-not-indexed/first detected not provided. Earlier research lacks an exact cohort snapshot; saved this session's exact URLs and source hash in `research/indexing-cohort-2026-10-16.json` for future comparison. No repeated full crawl audit or speculative indexing/link/lastmod change.
- Bing page and keyword reports each198 impressions/7 clicks,35 pages/134 queries; prior167/6,33/114. Reporting periods absent, so snapshot deltas are not proven weekly growth. Cards per Sheet27/2/position5.15, Rulebook Reference24/1/3.17, Playtesting Hub22/0/3.73, Exploding Dice11/2/4.55. Preserve title/H1/URLs; no causal SEO gain attributed to prose fixes.
- GA4 September18–October15:31 active/31 new/175 events/36.84sec engagement. Bing organic3 active/5 sessions, DuckDuckGo1/1, twelve.tools1/2, SellWithBoost1/1. Google/ChatGPT rows absent, not independently proven zero. Direct25 active/Singapore12 may include QA/automated activity. Prior window overlaps21days; aggregate deltas are not independent weekly growth. QA transport is suppressed.
- Decision: **FIX — Cards per Sheet invalid-input/impossible-layout defect**. Production HTTP/source/actual Edge/screenshot reproduced empty/zero sheet width→NaN%, zero card/bleed/gutter→Infinity+NaN, and no-fit layout→0 sheets for360 cards, with Copy/Print enabled. This is missing Sheet validation/zero-yield state handling, not a deployment/crawl issue.
- Fix scope: only the Sheet handler in `assets/js/calculators.js` plus target `tools/cards-per-sheet-calculator.html`. Validate entered finite values, positive dimensions, non-negative allowances and safe whole-number demand; reject unsupported numeric intermediates; clear stale outputs, mark invalid field, disable Copy/Print, hide invalid calc/summary in print. Valid no-fit reports say Not possible and remain useful/copyable/printable; zero demand stays0sheets. Equivalent first-card/pitch grid preserves ordinary results and checks footprint first. Decimal dimensions supported; scoped large-number wrapping/disabled styles and print units/URL note; versioned target JS reference.
- No other calculator handler/bootstrap, CSS file, site.js, partial/generator, SEO/title/H1/URL/schema/link/sitemap/lastmod/homepage/badge/backlink change. Inventory100 public URLs/69 interactive Tools/six Hubs/index/102 HTML incl.partials/13 production JS unchanged. New fixture `tools/cards_per_sheet_fixtures.js` exercises38 cases plus repeat/change/Reset recovery.
- Local QA: content audit100/noissues,13 JS syntax pass,diffcheck pass. Installed Edge32 geometry checks:target8 widths1440/1280/1024/900/768/600/480/390 in valid+invalid states,2 mobile no-fit/large-number checks,7 regressions at1440/390. All8 target screenshots and representative invalid/large/print screenshots inspected. No overflow/clipping/header overlap/off-screen controls/markup leakage/nonfinite results in exercised states.
- Browser normal/default/A4/zero/no-fit/empty/negative/fractional/unsafe/overflow/decimal/repeat/recovery/Reset,actual clipboard,mobile menu,valid Print/invalid keyboard-print suppression pass. Other4 shared-handler defaults/Reset preserved. Initial restricted run's12 network-denial console errors were not a pass; permitted rerun has errors/warnings/pageerrors/internal+external asset failures0. No install or user-profile/security change; native printer-dialog pagination not claimed.
- Public pre-fix health15 endpoints200/committed-source match,correct canonical/robots/GA4/contact and sitemap100; earlier crawl baseline remains applicable. Latest cluster/Rulebook growth upgrade/all existing exclusions unchanged. Cards/Rulebook/Stack candidates reviewed; expansion branch not entered because priorityA selected. No fabricated discovery counts or new cluster.
- Deployment next: commit/push this scoped fix and weekly record, wait for matching Pages, repeat production runtime/layout/function/static checks, append exact deployment evidence. Closing documentation SHA comes from final Git state/session report rather than a fabricated self-reference.

### Deployment confirmation

- Implementation `7d549965fe9dbbba856de3d67a39243b93446ad4` (`Fix cards per sheet validation and impossible layouts`) pushed to main; actual remote SHA verified. Matching Pages run [38835043370](https://github.com/canghun13/tabletopmakerlab/actions/runs/38835043370) succeeded at2026-10-16 10:26:17KST for that exact SHA.
- Public Edge repeated32 geometry checks:target valid+invalid at1440/1280/1024/900/768/600/480/390, no-fit/large-number at390, seven regression pages at1440/390. Mobile invalid/large-number, desktop default and valid print screenshots inspected. All output/control/panel bounds, H1/header separation, menu and overflow checks pass.
- Full production functional suite passes:default42cards/9sheets,A4 9cards/40sheets,zero demand0sheets,no-fit360→Not possible,eight blanks,zero/negative/fractional/unsafe/overflow,decimal/repeat/recovery/Reset,actual Copy clipboard,valid Print/invalid keyboard-print suppression. No NaN/Infinity/stale numeric report in exercised invalid states. Other four shared handlers' defaults/Reset preserved.
- Production console errors/warnings,pageerrors,internal asset failures and external request failures all0, with analytics suppressed. Native printer-dialog pagination remains unverified; print-media and dispatch verified.
- Fifteen public HTML/robots/sitemap/CSS/JS/partial/favicon endpoints return200/source match. Correct canonical/robots/GA4/contact/schema retained; sitemap100 unique; target W3C HTML errors0 (one informational message); duplicate IDs0. Homepage/badges/backlinks/shared partials and metadata/links/sitemap remain outside the diff.
- Final status: **FIX — technical defect corrected, shipped and production-verified**. No remaining defect in the targeted release; Google backlog54 and unavailable indexing statuses remain observation limits. Closing documentation SHA comes from final Git state/session report. Next review can compare exact URLs against `research/indexing-cohort-2026-10-16.json`, obtain explicit Bing dates/organic engagement, and reassess growth/expansion with unchanged exclusions.

## 2026-10-23 - Weekly growth review and Exploding Dice correctness repair (FIX)

- Starting local HEAD/cached origin/actual remote main all `2724ca3a5a2de8674669e59822459b423c5a8ae1`, clean main. Actual remote checked before fetch;fetch/pull --ff-only up to date,ahead/behind0/0. Existing work preserved. README,handover and October16 research used as baseline.
- Used only the five exact current-session reports dated October23 plus GA4 user-behavior CSV;all accessible,no report-folder search/install/environment reset. Details and evidence: `research/weekly-growth-review-2026-10-23.md`.
- GSC July22–October20:198 impressions/0 clicks/0% CTR;recent7 October14–20=0 vs prior7=1;recent28=4 vs prior28=11;45 queries and top full-period pages unchanged. No title/H1/meta or speculative crawl changes.
- **New overall Coverage evidence** through October16:46 indexed/57 not indexed,unchanged in supplied chart since September5. Reasons:Discovered54 and Redirect3;Crawled-not-indexed not supplied/listed. No URL table/first-detected/crawl dates/redirect identities,so exact cohort comparison with `research/indexing-cohort-2026-10-16.json` remains unavailable. Indexed46 is now supplied evidence;do not treat three unidentified redirects as a proven regression.
- Bing page dimension229/7,40 pages;keyword230/7,157 queries (prior198/7,35/134). Preserve one-impression difference;period absent,so snapshot deltas not independent weekly growth. Cards30/2/position5.23,Rulebook28/1/3.43,Playtesting22/0/3.73,Exploding18/2/4.28 (prior11/2). Tiny positions do not justify title/H1 changes.
- GA4 September25–October22:39 active/39 new/196 events/30.77sec engagement. First-user Bing4,DuckDuckGo2,ChatGPT3;session Bing6,DuckDuckGo2,ChatGPT5,SellWithBoost1,Direct29. Google row absent,not independently proven0. Singapore15/Ashburn2 may include QA. Prior window overlaps21days;no conversion/independent weekly growth inference. QA transport suppressed.
- Decision: **FIX — Exploding Dice calculation/state defect**. Actual public HTML/source/Edge screenshots reproduced finite d1 limit2 mean/extra→em dash rather than3/2;d1 unlimited presented capped target probabilities though it never terminates;empty field retained stale copyable/printable output. Root causes:q=1 geometric0/0,missing termination/integer/work bounds,and status-only invalid returns. Also wrong result labels and visible `game???exact` in same target.
- Only Explode handler in `assets/js/game-math-calculators.js` changed:raw safe-integer validation,supported sides1–1000/dice1–100/extra limit0–100,trigger1–sides,non-negative safe target;reject d1 unlimited;finite d1 exact arithmetic;clear/flag invalid output and disable utilities. Ordinary formulas,30k whole-pool simulation,other eight handlers/bootstrap unchanged. Document80-roll unlimited simulation cap;no exact rare-event guarantee.
- Target HTML corrects labels/possessive,documents actual method/support limits,versions JS;scoped CSS wraps results,aligns900px labels,disables utilities visually,hides invalid shell in print and includes canonical source URL for valid print. New fixture `tools/exploding_dice_fixtures.js`:52 cases incl.independent enumeration/seeded simulation;Cards38 fixtures retained.
- SEO/title/H1/URL/meta/OG/canonical/schema/link/sitemap/lastmod unchanged;shared CSS/site.js/partials/generator/homepage/badges/backlinks untouched. Inventory100 public/sitemap URLs,69 interactive Tools,six Hubs,index;102 HTML incl.partials;13 production JS. Latest cluster/Crowdfunding and Rulebook growth upgrade plus all prior exclusions unchanged. Expansion not entered because priorityA;no fabricated discovery counts.
- Static QA100 pages/no issues,13 JS syntax pass,duplicate IDs0,JSON-LD parse and metadata/link/other-handler preservation checks pass,diffcheck pass. W3C target submitted-source HTML errors0/one informational message. Production-before17 representative endpoints200/source-match;no repeated full100URL crawl audit.
- Local installed Edge39 geometry checks:target valid+invalid8 widths1440/1280/1024/900/768/600/480/390,maximum390,and11 regression pages at1440/390. All target screenshots plus invalid/large/print inspected;900px label alignment corrected and complete suite rerun. Functional normal/d1/boundary/empty/invalid/repeated/recovery/Reset/actual Copy/menu/valid Print/invalid keyboard-print checks pass. Eight other math defaults/Reset match production baseline;Cards remains42cards.
- Final local console errors/warnings,pageerrors,internal/external asset failures0 each. Initial sandbox launch/cross-environment localhost failures were not passes;permitted existing Edge/temp-profile and same-environment static server completed QA. No installation/user-profile/security change. Native printer-dialog pagination unverified;print-media/dispatch verified.
- Next:commit/push this repair and record,wait for exact-SHA Pages and repeat public source/runtime/layout/functional checks,then append deployment evidence. Closing documentation SHA must come from final Git state/session report,not a self-reference.

### Deployment confirmation

- Implementation `6838593814ed4fb6ca0d53d76c2bb7aea94718d4` (`Fix exploding dice degenerate chains and invalid reports`) pushed to main;actual remote SHA verified. Exact-SHA Pages [run39915402432](https://github.com/canghun13/tabletopmakerlab/actions/runs/39915402432) succeeded at2026-10-23 07:05:07UTC/16:05:07KST.
- Public17 representative endpoints200/source-match,including changed HTML/math JS. Canonical/robots/GA4/contact `canghun13@naver.com`/JSON-LD/partials/favicon/sitemap100 retained. HTTP apex and HTTPS www finish at HTTPS apex200;no claim that these identify the three Coverage redirect rows. Public target W3C HTML errors0/one informational message,duplicate IDs0.
- Actual public Edge repeated39 geometry checks across target8 widths1440/1280/1024/900/768/600/480/390(valid+invalid),maximum390,and11 regressions at1440/390. All target default/mobile invalid/maximum/print screenshots inspected. No overflow/clipping/overlap/off-screen controls/markup leakage/non-finite output in exercised states.
- Full production functional checks pass:finite d1 limit2 total3/extra2,target3→100%,target4→0%;unlimited d1 blocked;blanks/negative/fractional/unsafe/overflow/range invalid states clear stale results;default4.2/0.2;two-die finite8.167/0.333. Actual clipboard,repeated/recovery/Reset,menu,valid print dispatch/media/source URL and invalid keyboard-print suppression pass. Other8 math defaults/Reset match pre-fix production exactly;Home/Tools/Cards regressions pass.
- Production console errors/warnings,pageerrors,internal/external asset failures0 each,analytics transport suppressed. Native printer-dialog pagination remains unverified. No targeted release defect remains;Google discovered54/cohort/redirect URL identities and engagement-attribution limitations remain observation gaps.
- Final status **FIX — technical defect corrected, shipped and production-verified**. Closing documentation-only commit follows;exact final SHA comes from final Git/session report. Next:obtain indexed/affected/redirect URL evidence;explicit Bing periods and organic/ai-assistant landing engagement;choose next evidenced action without changing title/H1/URL/exclusions or automatically starting a new cluster.

## 2026-10-30 - Weekly growth review and Custom Dice exact-target repair (FIX)

- Starting local HEAD/cached origin/actual remote main all `4469a7075e1090bdc8b2091b02ad4b7fce006c10`,clean main. Actual remote checked before fetch;permitted fetch/pull --ff-only up to date,ahead/behind0/0. Restricted `.git/FETCH_HEAD` failure retried with permission;no reset/stash/clean/discarded work. README/handover/October23 research are the baseline.
- Used only five exact current-session attachments:October30 GSC Performance/Coverage-Drilldown ZIPs,Bing page/keyword CSVs,and GA4 user-behavior CSV.All accessible;no directory search/old raw report lookup/install/environment reset. Full record:`research/weekly-growth-review-2026-10-30.md`.
- GSC July28–October27:82 impressions/0 clicks/0% CTR;recent7 October21–27=4 vs prior7=0;recent28=8 vs prior28=8. Previous198 used an earlier start dateJuly22,so198→82 is not comparable-period collapse. Visible queries45→13/page rows37→33 also use changed windows;query/page/device dimensions kept separate. No title/H1/meta/slug edits.
- Coverage discovered54 throughOctober23,unchanged sinceSeptember5. **Exact cohort comparison with `research/indexing-cohort-2026-10-16.json`:54 shared,0 added,0 removed**. All last-crawl values1970-01-01 remain unavailable sentinel dates. Current indexed/crawled/redirect totals not supplied;last overall indexed46/not-indexed57/redirect3 was October16,not freshly measured. Redirect identities/first detected/indexed URL list still unavailable;baseline JSON preserved without duplicate snapshot.
- Bing page255/7/41 pages,keyword256/7/177 queries (prior229/7/40,230/7/157). Preserve dimension difference;period absent,so+26 impressions each is snapshot change,not proven weekly growth. Cards34/2/position5.29,Rulebook31/1/3.48,Exploding20/2/4.20,Custom11/0/2.64. Weighted custom-face query4/0/position2 supports relevance;small samples do not justify SEO rewrites.
- GA4 October2–29:42 active/42 new/197 events/26.17sec engagement. First-user Direct33,Bing3,ChatGPT3,Findly1,DuckDuckGo1,SellWithBoost1;session Bing5/Duck1/ChatGPT5/Findly1/SellWithBoost1/Direct33. Google row absent,not proven0;Findly medium unspecified,not verified referral. Singapore18/Ashburn1 may include QA. Rolling prior window overlaps21days;no conversions/independent weekly growth inference. QA transport suppressed.
- Decision:**FIX — Custom Dice weighted exact-target and input/report reliability**. Actual public source/Edge/screenshots show two d6 Exact7→2.78% not16.67%;one die1,1,2 Exact1→33.33% not66.67%;default Exact3→2.78% not22.22%. Root reducer added Boolean instead of favorable ordered-outcome multiplicity. At-least control44.44%=16/36 remains unchanged.
- Same-handler public probes also show empty faces→one zero face,invalid token silently discarded,fractional dice producing contradictory counts,and blank dice retaining copyable/printable results. Repair is scoped to Custom handler in shared `assets/js/game-math-calculators.js`,not other eight handlers/bootstrap.
- Validate1–30 safe-integer physical face scores(signed allowed),1–20 whole dice,non-negative safe target;require decimal scores/target scaled together to integers explicitly. Guard exact counts/partial sums,50,000 distinct totals and2,000,000 work transitions. Computational bounds are documented,not game-design recommendations. Invalid states clear/flag results,disable utilities and suppress invalid print. Recovery/Reset restores valid output.
- Target HTML corrects count/expectation labels and two corrupted prose fragments;documents physical-face weighting/examples/limits;versions JS;page-only CSS handles long counts/disabled controls/print URL/invalid print. New `tools/custom_dice_fixtures.js`:252 cases with independent physical-sequence enumeration and both work guards. Existing Exploding52/Cards38 fixtures pass.
- Metadata/title/H1/URL/schema/links/sitemap/lastmod/shared CSS/site.js/partials/generator/homepage/badges/backlinks unchanged. Inventory100 public/sitemap URLs,69 interactive Tools,six Hubs,index;102 HTML incl.partials;13 production JS. Latest Crowdfunding cluster/Rulebook growth upgrade/all prior exclusions unchanged. PriorityA means no expansion discovery or fabricated40-family count.
- Static100-page content audit/no issues,13 JS syntax pass,duplicate IDs0,JSON-LD and metadata/link/other-handler preservation checks pass,diffcheck pass. Submitted target W3C HTML errors0/one informational message. Representative public18 endpoints200/source match;no repeated whole100URL production crawl.
- Local Edge39 geometry checks:target exact+invalid8 widths1440/1280/1024/900/768/600/480/390,large-count390,and11 regression pages1440/390.All target screenshots plus invalid/large/print inspected;mobile count splitting corrected then full suite rerun. Exact/at-least/weighted/d6/signed/zero/impossible/20dice/empty/malformed/invalid/work limits/repeat/recovery/Reset/actual Copy/menu/Print pass. Other eight math deterministic outputs/Reset preserved;Exploding simulation checked within tolerance. Console errors/warnings/pageerrors/internal+external failures0 each. Native print-dialog pagination unverified;print media/dispatch verified.No install/user-profile/security change.
- Next:commit/push scoped repair and weekly record,wait for exact-SHA Pages,repeat public source/runtime/geometry/function checks,then append deployment evidence. Closing documentation SHA comes from final Git/session report,not a self-reference.
- Before final closure,two extra signed-boundary fixtures exposed a regression in the first iteration's fraction-first averaging:faces `9007199254740991,1,-9007199254740991` yielded0.5 not0.333.Native BigInt now sums face scores before converting final display averages;the exact-target count repair/support bounds are unchanged.252 fixtures include these cases.The precision follow-up must pass local/public QA before final completion;no dependency/new feature added.

### Deployment confirmation

- Implementation `e8dc27e92ee3f7ae880c9d1a509a36d1a9819588` (`Fix custom dice exact-target weighting and invalid reports`) pushed to main;actual remote SHA verified. Exact-SHA Pages [run40985482828](https://github.com/canghun13/tabletopmakerlab/actions/runs/40985482828) succeeded at2026-10-30 01:23:17UTC/10:23:17KST.
- Public18 representative endpoints200/committed-source match,including changed HTML/math JS. Canonical/robots/static JSON-LD/GA4 snippet/contact `canghun13@naver.com`/partials/favicon/sitemap100 retained. HTTP apex and HTTPS www finish at HTTPS apex200;this does not identify the three historical Coverage redirect rows. Public target W3C HTML errors0/one informational message,duplicate IDs0.
- Production Edge repeated39 geometry checks:target exact+invalid at1440/1280/1024/900/768/600/480/390,large-count390,and11 regressions1440/390.All target-width/mobile invalid/large/print screenshots inspected.No overflow/clipping/header overlap/off-screen controls/markup leakage/non-finite output in exercised states.
- Corrected public results:default Exact3=8/36=22.22%,two d6 Exact7=6/36=16.67%,one die1,1,2 Exact1=2/3=66.67%. At least control preserved:default16/36=44.44%,two d6 target7=21/36=58.33%. Empty/malformed/fractional/unsafe/range/work-limit invalid states clear reports/blockutilities;repeated/recovery/Reset,actualclipboard,menu,valid Print/media/source URL and invalid keyboard-print suppression pass. Other eight math deterministic results/Reset match baseline;Exploding random probability within tolerance;Home/Tools/Cards regressions pass.
- Production console errors/warnings/pageerrors/internal+external asset failures0 each.Analytics transport suppressed;GA4 snippet preservation only,not live collection.Native print-dialog pagination remains unverified. Unsupported decimal/unbounded distributions are explicit limits,not silent answers.Final precision follow-up verified below;current overall indexing/redirect identity/attribution limitations remain observation gaps.
- Final status **FIX — technical defect corrected, shipped and production-verified**. Closing documentation-only commit follows;exact final SHA comes from final Git/session report.Next:preserve54-URL comparison;obtain current indexed/crawled/redirect URL evidence and dated Bing/organic+AI landing engagement;select next evidenced action with current title/H1/URL/exclusions unchanged.No automatic cluster expansion.

### Final precision follow-up confirmation

- Follow-up implementation `e98dbf55922ee1f923f681c3885a815855321a15` (`Preserve custom dice expectation precision at signed boundaries`) pushed to main;actual remote verified.Exact-SHA Pages [run40986221310](https://github.com/canghun13/tabletopmakerlab/actions/runs/40986221310) succeeded at2026-10-30 01:31:00UTC/10:31:00KST.
- Final252 Custom+52 Exploding+38 Cards=342 fixture cases pass.Public browser includes both added cancellation cases:one die with9007199254740991,1,-9007199254740991→0.333 per-die/pool;two dice with4503599627370495,1,-4503599627370495→0.333 per-die/0.667 pool.The first iteration averaging regression is resolved with exact BigInt score summation before display conversion.
- Final public18 endpoints200/HEAD-source match,target W3C errors0/one informational message.Edge repeated39 geometry checks and complete functional suite including signed boundaries,Copy/Reset/menu/Print/invalid-report suppression.All other eight handlers retain regression results;Exploding simulation within tolerance.Updated desktop/mobile/large/print screenshots inspected.Console errors/warnings/pageerrors/internal+external failures0 each.Analytics suppressed;native print-dialog pagination unverified.
- Final status:**FIX complete for the targeted supported model,shipped and publicly verified**.No remaining targeted release issue;indexing/redirect identities/attribution gaps remain as documented.Closing documentation-only commit follows;exact final SHA comes from final Git/session report.No new cluster/page or protected-area change.

## 2026-11-04 - Weekly review and shared draw-probability repair (FIX)

- Start local HEAD/cached origin/main/actual remote main all `7d769dda5dc80d603b7971618a1937901fd796a8`, clean main. Actual remote checked before fetch; permitted fetch/pull --ff-only up to date, ahead/behind0/0. Restricted DNS failure retried with permission; no install/reset/stash/clean/discarded work. README/handover/October30 research are the baseline.
- Only five exact current-session November4 GSC Performance/Coverage ZIPs, Bing page/keyword CSVs and GA4 user-behavior CSV used; all accessible, no report-folder search/old raw reports. Full evidence: `research/weekly-growth-review-2026-11-04.md`.
- GSC August2–November1:50 impressions/0 clicks/0% CTR. Recent7 October26–November1=9 versus prior7=4; recent28=15 versus prior28=6. Small samples. Prior82 used July28–October27, so82→50 is not comparable-period decline. Visible queries4/sum10 impressions; page rows28/sum175; chart50. Keep dimensions separate; no title/H1/meta/URL rewrite.
- Coverage endsOctober23, notNovember4:Discovered54 unchanged sinceSeptember5; exact comparison with `research/indexing-cohort-2026-10-16.json`:54 shared/0 added/0 removed. All lastcrawl1970 dates unavailable sentinels. Current indexed/crawled/redirect totals not supplied; last overall46 indexed/57 notindexed/3redirect remainsOctober16 evidence. No duplicate cohort snapshot or repeated100URL live crawl audit.
- Bing page277/7/41 pages; keyword278/7/187 queries; CTR2.53%/2.52%. Prior255/7/41 and256/7/177: +22impressions each,0clicks,+10queries; periods absent, not independent weekly growth. Bag16/0/position6.31 versus5/0/5.2 is strongest new signal. Cards38/2/5.29, Rulebook31/1/3.48, Exploding20/2/4.20; good small-sample positions retained.
- GA4 October7–November3:40active/39new/181events/7.2sec engagement. First-user Direct31/ChatGPT3/Bing2/Duck2/Findly1/SellWithBoost1. Sessions Direct32/ChatGPT5/Bing2/Duck2/Findly1/SellWithBoost1. Google row absent, not proven0; Findly medium unspecified; no conversion or quality claim. Prior window overlaps23days after a five-day shift, not independent weekly comparison. Direct/Singapore18/Ashburn1 may mix QA/automated traffic; city does not prove bots. Analytics transport suppressed in QA.
- Decision **FIX — shared draw-probability calculation and Bag report reliability**. Actual public source/Edge showed Bag with replacement zero targets→100% (must0); Pool p0 or p1 exact wrong; failed Reroll impossible event→100%; Card Draw10/2/draw3 exact1→53.33% (must46.67%); Opening Hand10/hand2/A2/B2→all0 (must37.78/66.67/8.89%). Root causes:bin logarithms replaced zero factors with1, and exact hyperTail summed the whole upper tail.
- `assets/js/game-math-calculators.js`:only bin/hyperTail helpers + Bag handler changed. Explicit deterministic binomial endpoints; exact hypergeometric upper bound=k. Bag exact/at-least/none use selected replacement rule, expectation consistent; with-replacement overdraw has unavailable other-model comparison, not fake0%. Raw safe whole counts/N>=1/K<=N/no-replacement draw<=N; zero draws/targets and impossible targets valid;1,000draw browser-work cap documented. Invalid Bag reports clear/flag/blockCopyPrint/keyboardprint; recovery/Reset restores.
- Bag HTML corrects labels, explains two models/exact versus at-least/examples/limits and corrupted possessive; scoped wrap/disabled/print CSS + versioned JS. Four other direct consumers Dice Pool/Reroll/Card Draw/Opening Hand change script cache key only; their validators/unrelated labels/prose are not claimed comprehensively fixed. Other handlers/bootstrap unchanged. No SEO/head/schema/links/sitemap/lastmod/shared CSS/site.js/partials/generator/homepage/badge/backlink changes.
- Inventory100 public/sitemap URLs,102HTML incl.two partials,76Tools HTML=69interactive/sixHubs/index,13production JS. Latest Crowdfunding cluster/Rulebook growth upgrade and full prior exclusions/discovery sets unchanged. PriorityA: no expansion discovery or invented40-family count.
- New `tools/draw_probability_fixtures.js`:2,416 cases (30invalid), plus helper normalization/exact-tail/change/Reset checks, independently enumerating tokens/cards/Bernoulli/reroll face pairs across five consumers. Previous Custom252/Exploding52/Cards38 pass;total2,758 handlerfixtures. Static100page content audit/no issues,102HTML IDs0,100public SEO/GA4/local-asset paths,13JS syntax,metadata/schema/link/other-handler preservation and diffcheck pass. W3C submitted-source five pages each0errors/one informational message.
- Before-change public22 representative endpoints200/committed-source match. Final local installed Edge48 geometry checks:Bag valid+invalid at1440/1280/1024/900/768/600/480/390;overdraw/large390;Pool/Reroll endpoint states1440/390;11regression pages1440/390. All target-width/invalid/overdraw/large/print screenshots inspected. Found390px print-summary input/value overlap, fixed Bag-only alignment and repeated full suite. Corrected calculations/invalid/recovery/Reset/repeated/change/actualclipboard/menu/validprint/current inputs/results/sourceURL/invalidkeyboardprint pass. Seven ordinary math defaults/Reset retained;Opening intentionally corrected independently;Exploding random output within tolerance.
- Final local console errors/warnings/pageerrors/internal+external failures0 each. No exercised overflow/header overlap/offscreen controls/markup leakage/nonfinite results. Native printer-dialog pagination unverified;print media/dispatch/summary geometry verified. No dependency/profile/security changes.
- Next:commit/push this repair and record,wait exact-SHA Pages,repeat public source/W3C/runtime/layout/functional suite,then append deployment evidence and closing documentation commit. Final SHA comes from final Git/session status,not self-reference. Data gaps remain indexing totals/redirect identities and dated Bing/organic+AI landing engagement;no automatic new cluster.

### Deployment confirmation

- Implementation `27795ea5844aea522160adc270e207e27d49a164` (`Fix draw probability exact events and endpoint models`) pushed to main; actual remote verified, ahead/behind0/0 and clean before closing docs. Exact-SHA Pages [run41761524835](https://github.com/canghun13/tabletopmakerlab/actions/runs/41761524835) succeeded at2026-11-04 02:34:19UTC/11:34:19KST.
- Public22 representative endpoints200/HEAD-source match, including five changed consumer HTML and math JS. Canonical/robots/static JSON-LD/GA4/contact `canghun13@naver.com`/partials/favicon/sitemap100 retained. HTTP apex and HTTPS www finish at HTTPS apex200; historical three redirect identities remain unknown. Public-URL W3C five affected pages each0errors/one informational message;IDs0. Homepage/badges unchanged.
- Public Edge repeated all48 geometry checks across eight target widths1440/1280/1024/900/768/600/480/390, invalid/overdraw/large390, Pool/Reroll endpoints1440/390 and11regression pages1440/390. All target-width/invalid/overdraw/large/print screenshots inspected. No exercised overflow/clipping/header overlap/offscreen control/markup leakage/nonfinite output.
- Actual public corrections:Bag10/2/3 replacement main48.80/exact38.40%,no replacement53.33/46.67%;zero targets at least1→0%;overdraw exact37.50%,othermodel unavailable. Card exact46.67%;Opening A37.78/either66.67/both8.89%,full redrawA61.28%;Pool/Reroll deterministic endpoints correct. Independent2,416 draw+342 retained fixture cases pass. Other ordinary defaults/Reset retained;Opening intentionally corrected independently,Exploding random check within tolerance,Custom BigInt unchanged.
- Invalid/recovery/repeated/change/Reset,actualclipboard,mobilemenu,valid Print dispatch/media/current input summary/results/canonicalURL and invalid keyboardprint suppression pass. Print-summary input/value geometry passes. Console errors0/warnings0/pageerrors0/internal+external failures0. Analytics transport suppressed:snippet preservation only,not live GA4 collection. Native printer-dialog pagination unverified.
- **Final targeted status:FIX — technical defect corrected,shipped and publicly verified.** No new page/cluster or protected-area change. Other consumers' unrelated validation/labels/prose are outside scope,not claimed fully audited. Overall indexed/crawled/redirect URL identities and dated Bing/organic+AI landing engagement remain observation gaps.
- Closing documentation-only commit/push follows;exact final SHA/Pages success/remote equality/clean status come from final Git/session checks rather than a self-reference. Next state:preserve54URL cohort,obtain missing dated attribution/indexing evidence,then select the next evidenced action with metadata/exclusions unchanged.No automatic expansion.

## 2026-11-11 - Weekly review and Expected Value signed/distribution repair (FIX)

- Start local HEAD/cached origin/main/actual remote main all `74d8bb4d7396c5efaa47fbb36f1880912ed61bee`, clean main. Actual remote checked before fetch; initial restricted FETCH_HEAD write failure retried with permission. Fetch/pull --ff-only up to date,ahead/behind0/0. No reset/stash/clean/discarded work/install/environment reset. README/latest handover/November4 review/crawl diagnostic and cluster/upgrade records are the baseline.
- Used only five exact current-session November11 GSC Performance/Coverage ZIPs,Bing page/keyword CSVs and GA4 user-behavior CSV; all accessible,no report-folder scan/old raw report lookup. Full analysis/reproduction/scope/QA: `research/weekly-growth-review-2026-11-11.md`.
- GSC August9–November8:49impressions/0clicks/0%CTR;recent7 November2–8=3 versus prior7=9;recent28=16 versus prior28=5. Tiny samples. Prior50 used August2–November1,so50→49 is rolling-window change,not independent weekly decline. Three visible queries/sum10;26page rows/sum183;country/device49. Tabletop creator8/position68.5;Home40/41.1,Tools18/6.06. No title/H1/meta/URL change.
- Coverage now throughNovember6:Discovered54 unchanged sinceSeptember5;exact comparison with `research/indexing-cohort-2026-10-16.json`:54shared/0added/0removed. Lastcrawl1970 dates remain unavailable sentinels. Current overall indexed/crawled/redirect totals/identities/first-detected not supplied;last46indexed/57notindexed/3redirect evidence remainsOctober16. Prior crawl/depth/anchor diagnostic retained;representative23public endpoints checked rather than repeat100URL live audit;no speculative indexing fix/duplicate cohort snapshot.
- Bing page306/8/42pages,query305/8/207queries,CTR2.61/2.62%;prior277/7/41 and278/7/187→+29page/+27query impressions,+1click,+1page,+20queries. Periods absent,not independent weekly growth. Cards47/2/position5.32,Rulebook31/1/3.48,Exploding21/2/4.05,Bag16/0/6.31 unchanged,PunchboardYield4/1/1.75. EV has no visible supplied search/page row;fix selected for correctness,not invented traction.
- GA4 October14–November10:52active/51new/194events/13.15sec. First-user Direct43/ChatGPT4/Bing2/Duck2/Findly1;session Direct44/ChatGPT7/Bing2/Duck2/Findly1. Prior40/39/181/7.2 windows overlap21days;Direct drives most increase,not provenorganicgrowth. Bing+Duck sessions4 unchanged;Google row absent,not proven0;Findly medium unspecified;ChatGPT AI attribution,not conversion. Singapore13/Ashburn11 may mixQA/automated/genuine visits;geography alone proves neither bots nor popularity. No organic/AI landing engagement join;QA analytics transport suppressed.
- Decision **FIX — Expected Value signed outcomes and invalid distributions**. Public source/installed Edge/screenshots:control0/+4 at50/50→EV2/SD2;changing0 to−4 wrongly retainedEV2/SD2/min0 withCopyPrint enabled (mustEV0/SD4/min−4). Probability150+50 wrongly displayedtotal100% viaclamping;50% incomplete mass producedEV1/SD1.581;blank value retainedstalecopyable report. Root:nonnegative shared base/coercion inappropriateforlosses,status-only invalidreturns,clampedtotals and unnormalizedvariance.
- Only EV handler and EV Add outcome template change in `assets/js/game-math-calculators.js`;other eight handlers/shared helpers unchanged. Readrawfinite signed/decimalvalues and0–100%probabilities;require100%complete mutuallyexclusive table within1e-8percentagepoint roundoff tolerance;only acceptedroundoffrescaled,notinvalidweights. Compensatedsignedsums retaincancellation;zero-probability rows excludedfrompossible range;nonfinite arithmetic/underflowingpositiveprobability rejectedwithrescaleguidance. Not arbitraryprecision.
- Target `tools/expected-value-calculator.html` corrects labels/constraints/method/signed examples/limits/corruptedpossessive and versionsJS. ScopedCSS wraps/marksdisabled/hidesinvalidprint/printsinputsummaryandcanonicalURL. Scientificnotationfor magnitudes>=1e12 replaces unreadablelongzerostrings;presentationthresholdonly. Resetretainsrowcountandrestoresaddedrowszero/zero,documented;no newremove/downloadfeature. SEO/title/H1/meta/OG/canonical/schema/anchors/sitemap/lastmod/sharedCSS/site.js/partials/generator/homepagebadges/backlinks unchanged.
- Inventory100public/sitemapURLs,102HTMLincl2partials,76ToolsHTML=69interactive/sixHubs/index,13productionJS. LatestCrowdfundingcluster/Rulebookgrowthupgrade andfullpriorexclusions/discoverysetsunchanged.PriorityA:noexpansiondiscoveryorfabricated40familycount.
- New `tools/expected_value_fixtures.js`:643cases incl20invalidand600independent100ticketenumerations,signed/decimal/zero/cancellation/mass/range/arithmetic/add/change/Reset. ExistingDraw2416/Custom252/Exploding52/Cards38pass;total3401handlerfixturesplushelperchecks. Contentaudit100pages/noissues;102HTMLIDs0;100publicSEO/GA4/localassetpaths;13JSsyntax;targethead/schema/linkandotherhandlerpreservation;diffcheckpass.W3Csubmittedtarget0errors/oneinformationalmessage.
- Final local installedEdge40geometrychecks:EVsigned+invalid8widths1440/1280/1024/900/768/600/480/390;large/longlabel390;11regressionpages1440/390. Alltargetwidth/invalid/large/longlabel/print screenshotsinspected,scientificnotationadjustmentthenfullsuiterepeated.Functionalnormal/signed/decimal/sureloss/zeroprobability/invalidmass/blank/nonfinite/range/overflow/cancellation/repeated/Add/Reset/recovery/actualclipboard/menu/printdispatch/media/inputsummary/currentresult/sourceURL/invalidkeyboardprint pass. Other8mathdefaults/Resetmatchproductionbaseline;Explodingsimulationwithintolerance.
- Final localconsoleerrors/warnings/pageerrors/internal+externalfailures0each.Noexercisedoverflow/headeroverlap/offscreencontrol/markupleakage/nonfinitereport.Nativeprinterdialogpaginationunverified;printmedia/dispatch/summarygeometryverified.No software/profile/securitychange.
- Next:commit/push,waitexact-SHAPages,repeatpublicsource/W3C/runtime/functional/layoutchecks,appendactualdeploymentrecordandclosingdoccommit.FinalSHAfromGit/sessionstatus,notself-reference. Preserve54URLcohort;obtainmissingindexing/redirect/daterange/attributionevidence;noautomaticnewcluster.

### Deployment confirmation

- Implementation `a8be3078cbb20f11012ec2943cbeb08bd10f0298` (`Fix expected value signed outcomes and invalid distributions`) pushed to main;actualremoteverified,ahead/behind0/0 andcleanbeforeclosingdocs. Exact-SHA Pages [run42959803671](https://github.com/canghun13/tabletopmakerlab/actions/runs/42959803671) succeeded at2026-11-11 04:32:24UTC/13:32:24KST.
- Public23representative endpoints200/HEAD-source match,includingtargetHTML/mathJS. Canonical/robots/staticJSON-LD/GA4snippet/contact `canghun13@naver.com`/partials/favicon/sitemap100 retained. HTTPapex/HTTPSwww finishHTTPSapex200;historicalredirectidentitiesstillunknown. PublictargetW3C0errors/oneinformationalmessage,IDs0.Homepage/badgesuntouched.
- PublicinstalledEdge repeatedall40geometrychecks:targetsigned+invalid8widths1440/1280/1024/900/768/600/480/390;large/longlabel390;11regressions1440/390. Alltargetwidth/invalid/large/longlabel/print screenshotsinspected.Noexercisedoverflow/headeroverlap/clipping/escapingcontrols/markupleakage/nonfinitereport.
- Public EV−4/+4 at50/50→0/SD4/range−4..4;−2/+6 at25/75→4/3.464;decimal−2.5/1.25 at20/80→0.5/1.5;sure−5 pluszerochance9000→−5/0/range−5..−5;cancellation→0.5;default2/2retained.Invalidmass/blank/nonfinite/range/overflow clearandblockreports;recovery/repeated/change/Add/Reset/actualclipboard/menu/validprintdispatch/media/currentsignedinputs/results/sourceURL/invalidkeyboardprint pass.Other8mathdefaults/Resetretained,Explodingsimulationwithintolerance,priorDraw/Customprecisionunchanged.Total3401handlerfixturespass.
- Productionconsoleerrors0/warnings0/pageerrors0/internal+externalfailures0.Analytics transportsuppressed;GA4snippetpreservationonly,notlivecollection.Nativeprinterdialogpaginationunverified;printmedia/dispatch/summarygeometryverified.
- **Final targeted status:FIX — technical defect corrected,shipped and publicly verified.** No newpage/cluster/protectedarea change.Unrelatedvalidators/proseoutsidescope,notclaimedsitewidebugfree.Indexingtotals/redirectidentities anddatedorganic/AIlandingengagement remainobservationaldatagaps.
- Closingdocumentation-onlycommit/pushfollows;exactfinalSHA/Pagesstatus/remoteequality/cleantreefromfinalGit/sessionchecks,notself-reference.Next:preserve54URLcohortthroughNovember6;obtainmissingindexing/daterange/attributionevidence;selectnextindependentlyevidencedactionwithmetadata/exclusionsstable.Noautomaticexpansion.

## 2026-11-19 - Weekly review and Dice Pool input/report repair (FIX)

- Start local HEAD / cached origin/main / actual remote main all `5a7bb3c8ed06c89520870bd2ebd23f36e6f4da87`, clean main. Actual remote checked before fetch; permitted fetch/pull --ff-only up to date, ahead/behind0/0. No reset/stash/clean/discarded work/install/environment reset. README/latest handover/November11 review and unchanged crawl/cluster/upgrade records are baseline.
- Five exact current attachments accessible; no report-folder search or old raw reports. Full details: `research/weekly-growth-review-2026-11-19.md`. **Two SearchPerformanceOverview CSVs are byte-identical, not Page Traffic/Keyword reports: deduplicate to one daily series.** Current Bing page/query/position data unavailable, not invented. No source report changed.
- GSC August17–November16:38 impressions/0 clicks/0% CTR; recent7 November10–16=1 versus November3–9=3; recent28=17 versus prior28=4. Prior49 used August9–November8, so49→38 is shifted-window difference, not independent weekly decline. Three queries sum9,20page rows sum161,countries/devices38. Tabletop creator7/position69.14;Home33/37.58,Tools15/6.93. Tiny samples, no title/H1/meta/URL rewrite.
- Coverage throughNovember13:Discovered54 unchanged sinceSeptember5; exact comparison with `research/indexing-cohort-2026-10-16.json`:54 shared/0 added/0 removed. Lastcrawl1970 dates unavailable sentinels. Current overall indexed/crawled/redirect totals/identities/first-detected absent; last46indexed/57notindexed/3redirect remainsOctober16 evidence. No duplicate cohort snapshot or repeated100URL live crawl audit;23 representative endpoints match source/200.
- Bing deduplicated daily overview August19–November17:376 impressions/9 clicks/2.39% CTR (not752/18). Recent7 November11–17=32/1 versus November4–10=41/0; recent28=129/2 versus previous28=126/5. Dated within-report comparisons now possible, but prior306/8page and305/8query snapshots had unknown periods/different dimensions; do not call+70/+71 comparable gains or attribute ninth click to a page/query. November11 Cards47/2/Rulebook31/1/Pool5/0 remain historical only.
- GA4 October22–November18:62active/61new/241events/15.71sec. First-user Direct52/ChatGPT3/Findly2/Bing2/Duck2/Qwant1; sessions Direct54/ChatGPT5/Findly2/Bing2/Duck2/Qwant1. Previous windows overlap20days after8day shift; +10active/+10new/+47events not independent weekly organic growth. Bing+Duck sessions4 unchanged,Qwant1 newly visible;Google absent not proven0,Findly medium unspecified,ChatGPT AI not conversion. Home27views/25active;Pool1/1 not demand proof. Ashburn11/Singapore10 may mix QA/automated/genuine traffic; no source-to-landing engagement join. Translated Korean title rows without path data do not establish new Korean public URLs. QA transport suppressed.
- Decision **FIX — Dice Pool invalid discrete inputs/nonfinite/stale reports and selected-event consistency**. Public Edge/source/screenshots:zero sides→NaN% with utilities enabled;1.5dice→27.22% and fractional range;threshold2.5 onone d6→75% despite discrete faces;blank dice retains53.91% copyable/printable. Shared base accepted0/fractions and only changed status on blanks;0/0 reached arithmetic. Normal5d6 threshold5 at least2=53.91% is control.
- Only Pool handler in `assets/js/game-math-calculators.js` and `tools/dice-pool-probability-calculator.html` changed. Raw safe whole fields,sides>=1,dice0–1000,mode validation; documented work cap not game benchmark. Zero dice,p0/p1,zero required and required>dice remain valid. Invalid clears/flags/disables utilities/hides keyboard print,recovery/Reset restores. Exact-mode extra-die comparison now compares exact event,not at-least;at1000 omitted. Deterministic possible range and result labels/method/examples/limits corrected;same-target corrupted possessive repaired. Scoped wrap/disabled/print summary/sourceURL CSS only.
- Shared helpers/bootstrap/other8handlers including EV/CustomBigInt/draw endpoints unchanged. SEO/title/H1/meta/OG/canonical/schema/anchors/sitemap/lastmod/sharedCSS/site.js/partials/generator/homepagebadges/backlinks unchanged. Inventory100public/sitemapURLs,102HTML incl2partials,76ToolsHTML=69interactive/sixHubs/index,13JS. Latest Crowdfunding cluster/Rulebook growth upgrade and full prior exclusions/discovery sets unchanged. No new public page/cluster or fabricated40-family discovery.
- New `tools/dice_pool_fixtures.js`:1358cases incl28invalid, independent physical-face enumeration, exact/at-least next-die events, empty/deterministic pools/work cap/safe counts/modes/change/Reset. Prior3401 retained;total4759handlerfixtures plus helper checks. Static100page audit/no issues;102HTMLIDs0;100publicSEO/GA4/localassets,sitemap100/13JSsyntax,target metadata/links and unrelated code preservation,diffcheck pass. W3C submitted target0errors/one informational message. Protected homepage badge exceptions unchanged.
- Final local installed Edge40geometry checks:target exact+invalid8widths1440/1280/1024/900/768/600/480/390;work-boundary/large-safe-count390;11regressions1440/390. All target-width/invalid/boundary/large/print screenshots inspected. Default53.91%;3d6 threshold5 exact1=44.44%/nextdie39.51%;atleast1=70.37%/next80.25%;0dice/required0=100%;p0/p1/valid impossible0%;invalid/recovery/Reset/change/actualclipboard/menu/printdispatch/media/inputsummary/results/sourceURL/invalidkeyboardprint pass. Other8 defaults/Reset retained;Exploding simulation within tolerance.
- Local console errors0/warnings0/pageerrors0/internal+external failures0;no exercised overflow/header overlap/offscreen controls/markup leakage/nonfinite reports. Native printer-dialog pagination unverified;print media/dispatch/summary geometry verified. Next:commit/push,exact-SHA Pages,repeat public source/W3C/runtime/layout/functions,append actual deployment record and closing docs. Final SHA comes from Git/session state,not self-reference.
- Next evidence:preserve54URL cohort throughNovember13;obtain current Bing Page Traffic/Keyword (not duplicate overview),overall indexing/redirect identities and organic/AI landing engagement. Keep metadata/exclusions stable;no automatic expansion.

### Deployment confirmation

- Implementation `f8f19d9bc5adeb4aac76a6cf402027bc630373cc` (`Fix dice pool discrete inputs and invalid reports`) pushed to main; actual remote verified,ahead/behind0/0 and clean before closing docs. Exact-SHA Pages [run44462251885](https://github.com/canghun13/tabletopmakerlab/actions/runs/44462251885) succeeded at2026-11-19 05:02:02UTC/14:02:02KST.
- Public23 representative endpoints200/HEAD-source match,including Pool HTML/mathJS. Canonical/robots/staticJSON-LD/GA4snippet/contact `canghun13@naver.com`/partials/favicon/sitemap100 retained. HTTPapex/HTTPSwww finishHTTPSapex200;historical redirect identities remain unknown. Public target W3C0errors/one informational message,IDs0. Homepage/badges untouched.
- Public installed Edge repeated all40 geometry checks:Pool exact+invalid8widths1440/1280/1024/900/768/600/480/390;work-boundary/large390;11regressions1440/390. All target-width/invalid/boundary/large/print screenshots inspected;event unit asserted in DOM. No exercised overflow/header overlap/clipped or offscreen controls/markup leakage/nonfinite report.
- Public default53.91%;3d6 threshold5 exact1=44.44%/next39.51%,atleast1=70.37%/next80.25%;zero dice/required0=100%,positive required0%;p0/p1/deterministic ranges correct;required>dice valid0%. Zero sides/fractional/blank/nonfinite/unsafe/workcap errors clear/flag/block reports;correction/repeated/change/Reset/actualclipboard/menu/validprintdispatch/media/current inputs/mode/results/sourceURL/invalidkeyboardprint pass. Other8 math defaults/Reset retained,Exploding random result within tolerance. Total4759 fixtures pass;EV/Custom precision/shared draw fixes unchanged.
- Production console errors0/warnings0/pageerrors0/internal+external failures0. Analytics suppressed:GA4 snippet preservation only,not live collection. Native printer-dialog pagination unverified;print media/dispatch/summary geometry verified.
- **Final targeted status:FIX — technical defect corrected,shipped and publicly verified.** No new public page/calculator/cluster or protected-area change. Current Bing page/query data and overall indexing/redirect/landing-engagement evidence remain observation gaps,not release blockers. No sitewide bug-free claim.
- Closing documentation-only commit/push follows;exact final SHA/Pages status/remote equality/clean state from final Git/session checks,not self-reference. Next:preserve54URL cohort throughNovember13;obtain current Bing Page Traffic/Keyword (deduplicated overview is not that),indexing/redirect and organic/AI landing evidence;select next independently evidenced action with metadata/exclusions stable.No automatic expansion.

## 2026-11-24 - Reroll signed comparison and invalid reports (FIX)

- Start local HEAD / cached origin/main / checked remote main all `8b18021b1261a9eb946de88f17f83a52bc52c7b9`, clean. Actual remote checked before fetch/pull --ff-only; already up to date, 0/0. No discarded work or environment changes.
- Five supplied reports parsed as data; see `research/weekly-growth-review-2026-11-24.md`. GSC Aug22–Nov21 35 impressions/0 clicks; last seven Nov15–21 1/0, previous 1/0. Prior38 is a different rolling window. Coverage through Nov16: unchanged54 Discovered, same committed cohort (0 added/removed). Overall indexed/crawled/redirect data absent.
- Bing has both current dimensions: pages380/9/51 rows, keywords378/9/262 rows, dates absent. Do not compare directly to Nov19 daily overview376/9. Cards54/2, Exploding25/3, Reroll24/0 (historical16/0). Neither a query-page join nor a comparable week-on-week gain is known.
- GA4 Oct27–Nov23:77 active/76 new/282 events/12.62s. Prior period overlaps23 days. Direct first-user active52→68 accounts for the rise; Bing2/DuckDuckGo2/Qwant1 organic sessions unchanged. Google row absent, not proven0. ChatGPT4 sessions, Findly1 unspecified medium; no landing attribution or verified conversion.
- Priority A FIX. Public Edge showed 4d6, threshold5, at least1, Keep worst:80.25%→37.57% yet deltas0/0, because the probability formatter clamped signed values. Zero sides produced NaN, invalid input left old results copyable/printable. Normal failure reroll96.10% preserved.
- Only Reroll handler and target HTML changed. Signed percentage points and relative change separate; zero baseline unavailable. All four modeled rules retained, including one-winning-face-only retry. Safe whole counts, sides>=1, 0–1,000 dice work limit. Clear invalid results, flag field, block Copy/Print (including invalid print media), restore on correction/Reset. Target labels/method/print CSS; no changes to common helpers, other eight handlers, shared assets, SEO, sitemap or protected homepage badges.
- 100 public URLs, 69 interactive Tools; no new public page/calculator/cluster. Latest cluster Crowdfunding Audience & Campaign Analytics, latest growth upgrade Rulebook Completeness Checker. Prior exclusions unchanged; no expansion discovery after proved defect.
- Fixtures5,069 pass including Draw Probability2,726 (+310), including physical face-pair calculations, signed deltas and invalid recovery. Content audit100 pages clean, 102 HTML duplicate IDs0,13 JS syntax checks pass, target W3C source0 errors; pre-change23 public responses200/source match. Final local Edge40 geometry checks at1440/1280/1024/900/768/600/480/390 and 11 regression pages; math, Copy, Reset, menu, Print dispatch/media and invalid suppression pass. Console errors/warnings/page errors/asset failures all0. Actual printer pagination unverified; analytics transport suppressed.
- Deployment complete: implementation `9bb083c3f6780aac5ecddfebe71ba3560f9c7e30`, [exact-SHA Pages run 45319391031](https://github.com/canghun13/tabletopmakerlab/actions/runs/45319391031) succeeded November24 12:26:05 KST. Public 23 endpoints HTTP200/source match, Reroll W3C0 errors (one informational message); SEO/GA4/sitemap/contact preserved.
- Public Edge repeated 40 checks including 11 regression pages: −42.68 pp and −53.18% loss, normal96.10%, all four rules, zero/large relative differentials, bounds, recovery/Reset, clipboard, menu, print and invalid suppression verified. Desktop/mobile/invalid/print screenshots reviewed. Console errors/warnings/page errors/internal and external asset failures all0. Actual printer pagination and live GA4 collection not verified.
- FIX complete for Reroll; no new public page. Closing commit records evidence only, final SHA/status checked from Git. Next: keep watching exact54 cohort, request overall indexed/redirect evidence and dated Bing/source-to-landing measurements before new SEO work.

## 2026-12-01 - Dice Probability exact counts and invalid inputs (FIX)

- Start local HEAD / cached origin/main / actual remote main all `a69e5ff034e5f035b093ac9d91f99580109ab5ed`, working tree clean. Actual remote read before fetch and pull --ff-only; up to date, 0/0. No discarded work or environment changes. [Weekly review](research/weekly-growth-review-2026-12-01.md) records evidence from all five current-session attachments.
- GSC Aug 30–Nov 29: 35 impressions, zero clicks; Nov 23–29 5/0 vs preceding 1/0; recent 28 days 9/0 vs 15/0. Same three visible queries. Coverage Sep 4–Nov 27: Discovered 54, same committed cohort, no added/removed. Overall indexed/crawled-not-indexed states and redirect identities are not supplied; 1970-01-01 is not a known crawl date.
- Bing dates absent: pages 420/8/52 rows vs 380/9/51; keywords 416/8/285 rows vs 378/9/262. Not additive or independent weekly totals. Cards per Sheet 60/2, Exploding Dice 30/3 remain observe candidates; no Dice Probability page-level Bing row. GA4 Nov 3–30: 96 active/96 new/334 events/9.53 s; prior window overlaps 21 days. Direct first-user active 68→88. Bing organic 2 sessions, DuckDuckGo 1, Qwant 1, ChatGPT AI 4, Findly 1 unspecified medium. No Google row, verified referral/conversion or channel-to-landing join.
- Priority A: public Dice Probability threw `Invalid array length` on fractional faces, left stale results with active Copy/Print, and rounded large exact counts. Exact BigInt distribution and target-only validation/report safeguards repaired it. The usual `2d6` exact 7 remains 16.67%; `30d99` exact 30 is one out of precisely `99^30`, marked <0.01%. The four modes remain, with safe integers, existing dice/face bounds, and inclusive ordered Between endpoints. The upper value is disabled and ignored outside Between.
- Production scope: `tools/dice-probability-calculator.html` and only the Dice handler/private logic in `assets/js/game-math-calculators.js`; extended existing `tools/draw_probability_fixtures.js`. No new production page, calculator or URL. 100 public/sitemap URLs, 102 HTML with two partials, 76 Tools HTML/69 interactive, 13 production JS. Shared CSS/site JS, other calculators, metadata, sitemap, partials and user-managed homepage badges unchanged.
- Growth candidates: Dice Probability 72/100 FIX (technical, not traffic-based); Cards per Sheet 28/100 and Exploding Dice 26/100 observe. No expansion discovery after Priority A. Latest implemented cluster remains Crowdfunding Audience & Campaign Analytics; latest growth upgrade remains Rulebook Completeness Checker. Keep the September crawl NO-CHANGE and all prior GO/HOLD/REJECT/MERGE/NO-GO boundaries, including the 40/60/50-family discovery sets and market/concept, email/partner/press and support-intelligence decisions. No prior family counted as new.
- QA: 6,139 counted fixture cases pass (1,070 added Dice runs), plus Balance and Crowdfunding suites; 100-page content audit clean, 102 HTML duplicate IDs 0, 13 JS syntax checks pass, target source/public W3C errors 0 (one informational message each). Local and public installed Edge each passed 39 checks covering 1440/1280/1024/900/768/600/480/390 and 11 regression pages. Tested exact and boundary values, error/recovery/Reset, real clipboard, mobile menu and valid/invalid print handling. Public clipping, page overflow, console errors/warnings, page errors and asset failures all 0 in scope. Native printer pagination and actual GA4 delivery not tested.
- Deployment complete: `b2d10f82681df2349ecfb3cd5400f48974d7e4e1`, [Pages run 46574294951](https://github.com/canghun13/tabletopmakerlab/actions/runs/46574294951) succeeded Dec 1 at 13:15:16 KST. Public 24 sampled URLs HTTP 200/source match; HTTP and www land on HTTPS apex; canonical/GA4/contact/robots/sitemap retained. **Targeted FIX closed**. Closing docs-only commit SHA and final remote/clean state are verified from Git, not self-referenced here.
- Next: obtain overall indexing/redirect evidence, dated Bing exports, and comparable marketing channel-to-landing engagement. Keep the exact 54-URL cohort and existing URLs unchanged until actionable evidence arrives.

## 2026-12-23 - 관리 이관(Claude) 및 계산기 로직·입력 검증 일괄 수정

- 관리 주체: 이 날짜부터 Claude가 관리. 시작 커밋 `5205a79`(Pages 배포 SHA 일치 확인).
- Board Game Box Size Estimator: 정육면체(부피의 세제곱근) 출력이 가장 큰 부품보다 작은 상자를 권하는 논리 오류였음. 이제 가장 긴·넓은 평면 부품(접은 보드/슬리브 카드)으로 내부 바닥면을 정하고, 계획 부피(허용치 포함)를 바닥면으로 나눈 깊이를 출력(가장 높은 주사위·토큰보다 작지 않음). 결과는 `L × W × H mm`. 카드 더미를 깊이 이하 칸(well)으로 나눈 수, 한 층에 안 들어갈 때 경고, 깊이가 길이보다 크면 세운 카드 트레이로 안내. 슬리브 여유 치수 입력(`sleeve-over`, 기본 3 mm) 추가. 기본값 결과 220 × 220 × 20 mm.
- 초기 계산기 28개(calculators / production / crowdfunding / publishing / reinforcement JS): 빈칸·음수·비숫자·% 100 초과·0 나눗수·소수 개수 입력 시 이전 결과가 남고 복사/인쇄가 가능하던 문제 수정. 공통 `TMLguard`가 결과를 지우고 해당 칸 표시(aria-invalid), 복사/인쇄 비활성화, 인쇄 시 결과 숨김, 고치면 즉시 복구. Cards per Sheet는 기존 자체 검증 유지.
- Punchboard: 토큰 폭·간격 0 → `∞ tokens`/`NaN%` 제거(0 불가 검증 + 0 나눗셈 방지).
- Production Overage: '불량 허용 부수'에 반올림 여유분이 섞이던 문제 수정(기본값 160 → 65). 반올림 부수 별도 표기, 예상 판매 가능 부수는 실제 예상 불량 기준.
- Print-and-Play: 미사용 면적 % 계산에서 ×100 누락(항상 99%대) 수정 → 기본 20.9%.
- Inventory Runway: 수요 0이면 `0 months` 대신 `No demand entered`.
- reinforcement 6개 도구의 결과 라벨 'First/Second/Third measure'를 실제 의미 라벨로 교체.
- 변경 JS 5개와 calculators.css 참조에 `?v=20261223` 캐시 무효화.
- QA: 기존 fixture 전부 통과(6,139+), 28개 도구 기본값 동일(Box 제외 의도적 변경), 빈칸 시 이전 결과 잔존 0건, 0 입력 비유한값 0건, 복구/Reset 정상, 페이지 오류 0.

## 2026-12-23 - 텍스트 깨짐·홈·메타 정리

- 인코딩 깨짐(`???`, `??`, 한자/한글 잔재) 25곳 수정: 도구 14개 + Contact + Privacy. 대부분 소유격 `'s`, 대시, `×`, 화살표 복원. 전체 HTML 재검사 결과 0건.
- 홈: 화면에 보이던 `>` 잔여 문자 제거, "Anchor tools in development / planned tool" 문구를 현재 상태로 교체, 대표 도구 카드 3→6개, Reference 버튼 추가. 사용자 관리 배지 영역은 바이트 단위 동일(검증함).
- 5개 도구(Board Fold, Campaign Profit, Component Weight, Insert Clearance, Print-and-Play)와 Inventory Runway의 description·og:description·JSON-LD 설명을 제목 반복에서 실제 설명으로 교체.
- 전 페이지 100개에 og:image(`/assets/og/tabletop-maker-lab.png`, 1200×630)와 `twitter:card` 추가.
- Playtesting 도구 4개 브레드크럼(화면·JSON-LD)에 허브 링크 추가.
- CSS: 비교표(Quote/Pledge Tier 등) 이중 스크롤 제거, 보고서형 도구는 1100px 이상에서 결과 표를 전체 폭으로 표시.

## 2026-12-23 - 헤더/푸터 정적 HTML화, 내부 문서 비공개

- 상단 메뉴·푸터가 JS fetch로만 들어가 원본 HTML에 Guides/Reference/About/Contact/Privacy 링크가 없던 문제 해결. `tools/build_partials.py`가 `partials/*.html`을 100개 페이지의 `data-partial` 자리에 정적으로 삽입(`<!--/partial-->` 표식, 재실행해도 변화 없음). **partials를 고친 뒤에는 반드시 `python3 tools/build_partials.py` 실행.** `site.js`는 자리가 비어 있을 때만 fetch(대체 경로 유지).
- 푸터에 Workflows 열 추가(6개 워크플로 허브 링크), 연도는 정적 2026 + JS 갱신. Guides/Reference 하위 페이지에서도 메뉴 현재 위치 표시.
- `site.js` 참조를 전 페이지 `?v=20261223`로 통일.
- `_config.yml` 추가: GitHub Pages(Jekyll)가 `README.md`, `handover.md`, `research/`, `tools/*.py`, fixture/QA 스크립트를 공개 사이트에 올리지 않도록 제외(저장소에는 그대로 있음). 페이지 HTML은 front matter가 없어 Jekyll이 그대로 복사.
- QA: 헤더/푸터 각 1개(중복 삽입 없음), partial fetch 0건, 모바일 메뉴 열림·aria-expanded 정상, 페이지 오류 0, content_audit 이슈 0.

## 2026-12-23 - 얇은 가이드·레퍼런스 재작성, 허브·계산기 본문 보강

- 가이드 10개 + 레퍼런스 5개를 실제 데이터·표·계산 예시·출처 목록·검토일(2026-12-23)이 있는 페이지로 전면 재작성. 생성 원본은 저장소 밖 스크립트였고, 이후 수정은 HTML을 직접 편집.
  - Kickstarter 수수료: 5% 플랫폼 + Stripe 3% + $0.30/건(10달러 미만 5% + $0.08), 세금·Pledge Manager 처리, 후원액별 실효 요율 표, $50,000/700명 예시. 출처: kickstarter.com/help/fees(2026-12-22 확인), 헬프센터.
  - Gamefound 수수료: 5% + 3% + 0.20/건, Pledge Manager는 수수료 없음(추가 결제분에만 부과), Kickstarter와 같은 캠페인 비교표. 7/27 감사에서 삭제됐던 실제 수치·출처를 복원한 것.
  - 카드 사이즈(mm/inch 표, 슬리브 여유, 블리드), 카드 스톡·슬리브 두께(GSM·코어·마이크론, 덱 높이 표), 박스·보드 사이즈(제조사 외치수/내치수, 접지 방식), 펀치보드(두께·블리드·간격·수율 예시), 제조 용어집(35개), Incoterms(EXW/FOB/DDP 책임표·착지가 비교), Landed cost, 유통 마진·로열티(기준가별 비교), 퍼블리셔 vs 자가출판, 인쇄 부수, 시제품→양산 체크리스트, 견적 비교, 크라우드펀딩 비용 체크리스트(손익분기 약 590명 예시).
- Guides/Reference 허브: "first release"·동일 문구 카드 설명을 실제 페이지 설명으로 교체하고 주제별로 묶음. 제목·description 갱신.
- 짧은 계산기 9개(Freight per Game, Insert Clearance, Advance Recoupment, Print-and-Play, Publisher Profit, Component Volume, Direct vs Distribution, Inventory Runway, Royalty)에 기본값 기준 계산 예시와 자주 묻는 질문 추가(수치 직접 검산).
- `site.css`에 기사형 페이지 스타일(표, 콜아웃, 체크리스트, 용어집, 출처) 추가, 참조를 `?v=20261223`로 통일. `llms.txt` 현재 상태로 갱신.
- sitemap: 오늘 실질적으로 내용이 바뀐 28개 URL에만 `lastmod 2026-12-23` 추가(나머지는 정확한 날짜가 없어 생략 유지).
- QA: 100페이지 390/1280px 가로 넘침·NaN·헤더/푸터 누락·JS 오류 0, 중복 description 0, 깨진 링크 0, content_audit 이슈 0, 본문 5-gram 유사도 25% 초과 쌍 0.

## 2026-12-23 - README·handover 정리

- README: 저장소 구조를 현재 상태(도구 69개, 허브 6개, 가이드 12, 레퍼런스 6, `_config.yml`, `assets/og`, `research`)로 갱신하고, partials 빌드·fixture 실행·`?v=` 캐시 키 규칙을 작업 규칙에 추가.
- handover: 맨 위에 "Current state" 요약(재고, 빌드 방식, 비공개 파일, 테스트, 검색 현황, 보호 영역, 미해결 질문, 남은 항목)을 두고, 아래는 날짜별 작업 로그로 유지. 제목·초기 기록의 글자 깨짐 정리(과거 기록 내 `???` 인용 예시는 원문 기록이므로 유지).

## 2026-12-23 - 배포 확인 및 후속 수정

- GitHub Pages 배포: `6bbd73c`, `9b3b67b`, `7c7d6c7`, `c79c933` 성공(`41fff49`는 다음 커밋에 포함되어 취소, 정상). 실제 사이트에서 Box Estimator 새 결과(220 × 220 × 20 mm), 정적 헤더/푸터(Workflows 열) 확인.
- 실제 사이트 확인 중 발견: Box Estimator 하단 Method/Example 문단 교체가 줄바꿈 때문에 적용되지 않아 옛 설명(정육면체, `??`)이 남아 있었음 → 수정. 전수 재검사로 남은 깨짐 2곳(Component Volume `20–40%`, Sleeved Stack `×`) 추가 수정. 재검사 결과 0건.
- `1531856` 배포 성공 후 실제 사이트 확인: 새 가이드·레퍼런스(검토일 표시) 정상, `handover.md`와 `research/*.md`는 404로 비공개 처리 확인.

## 2026-12-23 - 겹치는 도구 통합, 결정 사항 정리

- Advance Recoupment Calculator → Board Game Royalty Calculator로 통합: Royalty에 "Copies to recoup the advance" 결과와 recoupment 설명 추가, 결과 라벨을 의미 있는 이름으로 교체. 기본값 2,500 copies(기존 Advance 페이지와 동일).
- Freight Cost per Game Calculator → Landed Cost Calculator로 통합: "Logistics per game", "Logistics as % of manufacturing", 출고 수량 ±20% 시나리오와 컨테이너 예시 설명 추가.
- 옛 URL 2개는 리디렉트 스텁(`noindex,follow`, canonical, 즉시 meta refresh)으로 유지해 외부 링크·색인 손실 방지. sitemap(98개)·Tools 목록·내부 링크·llms.txt에서 제거/교체. 관련 링크 블록의 자기 링크·중복 링크 정리. `content_audit.py`는 리디렉트 스텁을 공개 페이지 검사에서 제외.
- handover 상단의 "이전 관리자 질문"과 "남은 항목"을 "Standing decisions"(확정 운영 원칙)으로 대체.
- QA: fixture 9종 통과, content_audit 이슈 0, 두 리디렉트 정상 이동, Royalty/Landed 결과 정상, 페이지 오류 0.

## 2026-12-23 - 마지막 점검

- Landed Cost 본문의 빈 "Cost category breakdown" 블록(값이 채워지지 않던 잔여 요소) 제거. 보강 도구 5개의 빈 scenario 문단 제거. 전체 도구 페이지에서 빈 결과 칸 0건.

## 2026-12-23 - 자가출판 가이드 예시 계산 오류 수정

- `guides/publisher-self-publishing.html`: 같은 날 새로 쓴 예시가 착지가 $33,000을 이중 차감(기여이익에 이미 반영됨)해 전량 판매 이익을 $10,000로 잘못 표시. $43,000으로 수정하고, 현금 회수에 필요한 직접판매 약 1,417부와 1,000부만 팔린 경우(-$15,000)로 위험 설명 교체.
- 운영 원칙의 GA4 차단 문장을 사실대로 정정(실사이트 확인 방문 일부는 GA4에 잡혔을 수 있음).

## 2026-12-23 - 전수 재검산

- Box Size Estimator: 접은 보드가 다른 부품 위에 놓인다는 점이 깊이에 빠져 있던 결함 수정. 최소 깊이 = 보드 두께 + 가장 높은 부품, 카드 칸 깊이 = 전체 깊이 - 보드 두께. 기본값 220 × 220 × 20 mm, 카드 5칸(이전 표시 4칸).
- Landed Cost: 수량 1~4에서 수량 시나리오가 "0 copies: $0.00"으로 나오던 문제 수정.
- Kickstarter 가이드: 권장 계획 요율 8%가 같은 페이지 표(8.3~8.6%)보다 낮던 모순을 8.5%로 수정. 근거 없는 문구 정리(카드 사이즈, 해외 카드). 박스 예시 칸 수, 견적 가이드 문구, About의 오래된 소개 수정.
- 기록 정정: 도구 수 67, fixture는 9종이 아니라 8종.
- QA: 35개 계산기의 모든 숫자 칸에 0/1/2/0.5/1,000,000 및 전체 0/1 입력, 비유한값·페이지 오류 0. 새로 쓴 가이드·레퍼런스 예시 숫자 재검산.

## 2026-12-23 - 홈 배지 영역 HTML 오류 수정

- 소유자 지시로 문법 오류만 수정: `height="36px"` 3곳 → `height="36"`, 남는 `</div>` 1개 제거. 배지 링크·이미지 12개는 동일.
- W3C Nu 검사기(vnu-jar)로 공개 페이지와 리디렉트 스텁 전체 검사: 오류 0.

## 2026-12-23 - 화면 직접 점검 후 수정

- 푸터: Workflows 열 추가 뒤 4번째 열이 아랫줄로 밀리던 배치를 4열로 수정, 어두운 배경에 묻히던 로고 첫 막대 표시, 모바일에서 "© 2026"이 세 줄로 갈라지던 문제 수정.
- 홈: 도구 카드 3+3 배치, 모바일 두 번째 버튼 들여쓰기 제거. Tools 목록: 6개 도구의 동일 설명을 실제 설명으로 교체, 묶음 이름 변경. Session Planner: "?." 겹침 제거.
- 화면 확인 범위: 페이지 유형별 14개를 390/1280px 스크린샷으로 확인.

## 2026-12-23 - 주간 작업: 롱테일 신규 6개, 색인 제외 페이지 보강

**자료 판독**
- GSC 실적 2026-09-22~12-21: 노출 35, 클릭 1(12-15, 홈, 모바일). 이전 창과 기간이 달라 증감 비교 안 함.
- 색인: "발견됨" 54개는 10-16 코호트와 동일(추가/제거 0). "크롤링됨-색인 안 됨" 19개가 처음 제공됨. 마지막 크롤링이 전부 7/24~8/1이라 12월 재작성 이후 내용은 아직 평가받지 않음.
- Bing(기간 표시 없음): 페이지 449/9/54개, 키워드 431/9/312개. 직전 420/8/52, 416/8/285. 롱테일 묶음: 용지별 카드 수, 슬리브 덱 높이, 익스플로딩·리롤, 룰북 섹션, 블라인드 테스트, 로열티/판매가, 픽셀 규격.
- GA4 11-25~12-22: 활성 121, Direct 114, Singapore 47. Bing organic 세션 9, Google organic 1. Direct/Singapore는 봇·QA 혼입 가능성이 커 실사용자 근거로 쓰지 않음.

**신규 (기존 페이지 중복 확인 후)**
- `reference/cards-per-sheet-chart.html`: 용지 8종 × 카드 표. 경쟁(marsupialpapers)에는 표·블리드·프리셋 없음.
- `reference/sleeved-deck-height-chart.html`: 10~300장 높이, 덱 박스 내부 치수. 기존 card-stock 페이지는 재질 설명, 이 페이지는 조회용.
- `reference/board-game-print-sizes-pixels.html`: 카드·보드·토큰 픽셀 규격.
- `guides/how-to-run-a-blind-playtest.html`: 진행 대본·관찰 양식·디브리핑 질문. 기존 playtest-plan은 세션 계획, readiness 도구는 사전 점검.
- `guides/how-much-can-you-sell-a-board-game-for.html`: 소매가별 부당 로열티, 선급금. distribution-royalties는 유통 구조 설명.
- `tools/board-game-production-cost-calculator.html`: 부품별 원가(BOM), 셋업비 분산, 인쇄 부수 3개 비교. Landed Cost는 제조비 합계를 입력받으므로 역할이 다름. JS는 `production-calculators.js`의 `bom`.
- 만들지 않음: 익스플로딩 주사위 평균표 독립 페이지(iamkate, enworld 등 강한 경쟁, 자기잠식) → 기존 계산기에 표로 추가. 확률 숙제형 토큰 문제(수익 의도 낮음).

**보강**
- Cards per Sheet: mm/in/cm 단위, 용지 8종·카드 11종 프리셋, 인치 부동소수 오차 허용(1e-7).
- 확률표 추가: Dice(2d6, 3d6), Dice Pool, Card Draw, Reroll, Exploding(한 면/두 면 폭발 평균, 목표치 확률). Fraction으로 계산.
- 계산 예시·표 추가: Backer Break-even, Stretch Goal, Defect Reserve, Punchboard Yield, Board Fold. Rulebook Sections에 표준 순서표.
- 신규 페이지로 가는 내부 링크를 관련 기존 페이지에 추가. 홈 카드 1개(주사위 → 제작 원가)를 교체.

**다음 판단 기준**
- 19개 재크롤링 여부와 신규 6개의 Bing 노출. 새 묶음은 이 결과에서 반응이 있는 주제(카드 인쇄, 제작 원가, 로열티)로 확장.
- 수익화 우선순위: 제작 원가·견적·크라우드펀딩·로열티 > 인쇄 규격 > 주사위 확률. 광고는 실제 검색 유입이 생긴 뒤 검토.
- QA: 기존 fixture 8종 통과, 36개 계산기 0/1/2/0.5/1,000,000 입력 비유한값 0, HTML 검사 오류 0, 390/1280px 가로 넘침 0, 신규·주요 변경 14개 화면 확인.
