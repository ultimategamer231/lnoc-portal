# LNOC public website baseline
2 December 2026 · a63cbcc · design/public-site-review

## What the baseline establishes

The site has two user journeys. A reader can browse Olympic news and sport information at /website/. An athlete or official can enter the separate, fictional meet desk at /index.html#home. The existing desk works through an entire correction and selection cycle. Its value and regression risk both argue for keeping the redesign inside the public-site boundary.

Windows, Node 24, installed Chrome, Playwright, isolated browser contexts. The README supports opening the desk directly from disk. For comparable routes and network measurements we served demo/ as the web root on loopback. Vercel publishes that same directory. The deployed public HTML, CSS, JS, logo and desk entry HTML matched local after normalizing text line endings. Remote images are independently served and can change. Tests exercised the local copy only.

## Prioritized findings

| Priority and effort | Evidence | Change and acceptance test |
|---|---|---|
| High · medium | A mobile homepage load requested roughly 1.9 MB in the first two runs. The delegation JPEG alone transferred 496 KB. The same football stock photo appeared in two sizes totalling ~592 KB. The early screenshot shows a navy panel while the image is pending. | Size the lead art locally, provide width and height, preload only a photographic LCP asset, lazy-load secondary media. Compare three like-for-like runs and inspect the first screen on a slow connection. |
| High · medium | Eight sports precede the newsroom. All eight releases, eleven event entries and eight gallery items share one long page. Each section repeats a large heading, intro and card treatment. At 390px the grids become long single columns. | Put three editorial selections directly below the hero, move complete searchable lists to dedicated pages and keep old anchors functional. |
| High · editorial dependency | Illustrative stock images appear under named events, a generic archive cover repeats a delegation photograph, and several sport links lead to the general committee About page. The one bundled public image is a 3,584-byte logo. | Credit genuine images, use original illustrations when appropriate, expose the destination on external links and verify membership separately. |
| High · small | Demo and IOC directory give different email and phone details. The current submit handler creates a mailto draft. | Confirm the public enquiry recipient before release. Keep the action labelled “Open email draft” and validate the fields. |
| Medium · medium | News, calendar, leadership and gallery containers depend on JavaScript for their initial content. Filtering has no shareable URL. Article details take readers off-site. | Deliver actual HTML for lists and details. Enhance search locally, keep URL parameters and source links. Verify direct reload and browser Back. |
| Medium · small | The calendar uses UTC ISO strings and expands month/year precision to daily boundaries. Its current filter combines ongoing ranges with future events. | Store date precision, timezone and published status separately. Render programme windows as windows. A past date alone cannot verify attendance or completion. |
| Medium · small | Standard desktop nav links measured 23px high. The lightbox arrows are styled at 40px. Several metadata styles are 10px, and the page layers later style overrides over earlier component rules. | Enlarge primary controls, use consistent metadata and focus styles, and consolidate CSS within the public site. Preserve current Escape and focus-return behavior. |

## Measurements

Three fresh Lighthouse 13.7.0 CLI runs on the local public homepage, default mobile simulated throttling, emulated Moto G Power and headless Chrome 158. External image hosts were enabled. Performance scores were **57, 56, 99**. Median LCP **6.90 s**, median performance **57**, median CLS **0**, accessibility **100**, SEO **63**. The fast run transferred fewer bytes. Variation limits claims about production visitors. The preview server applies X-Robots-Tag noindex, which affects SEO. No field INP data. Raw run summaries are in [evidence](evidence/lighthouse-baseline.json).

axe-core 4.10.3 returned zero violations for the WCAG 2 A/AA and 2.1 AA tags on the default public homepage. Browser checks also sampled the proposed home, news, contact and gallery. The tests omit screen-reader assessment and exhaustive interactive states. See [browser checks](evidence/browser-checks.json).

The static public HTML, CSS and JS are 12,066, 14,621 and 10,239 bytes on this checkout. No application package manifest, lockfile, build script or AGENTS.md was found. A repository dependency audit/lint/typecheck command does not exist. Browser tooling ran outside the app.

## Evidence and repeatability

[Desktop before](evidence/baseline-1440-home.png) · [Mobile before](evidence/baseline-390-home.png) · [Desktop full page](evidence/baseline-1440-full.png) · [Mobile full page](evidence/baseline-390-full.png). Section captures, menu, portal, desktop/mobile prototypes, full pages and dialog examples are in the same folder. Screenshots capture a point in time including any pending remote assets.

Start the review server with `node docs/redesign/preview-server.cjs`. Open http://127.0.0.1:4179/website/ for baseline and http://127.0.0.1:4179/review/ for design. Review files sit outside the Vercel output. Full lab JSON, reference pack, temporary test scripts and the isolated portal screenshot output are in the adjacent design-reference directory.
