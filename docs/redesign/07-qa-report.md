# Public website implementation QA
3 December 2026 · Windows · Node 24 · local static hosting

## Scope and evidence

36 generated pages, eight articles, eight sports, eleven event listings, eight gallery collections and four officers. The common shell, approved hero, illustrated media, listing filters and detail pages are confined to the public website. The publishing sources live in site-source/ and the generated output in demo/website/. The existing role picker, desk scripts/styles, portal test and Vercel config match a63cbcc.

[Desktop](evidence/implementation/1440-home.png) · [Mobile](evidence/implementation/390-home.png) · [Full homepage](evidence/implementation/1440-full.png) · [Local link and axe results](evidence/implementation/audit.json) · [Lighthouse runs](evidence/implementation/lighthouse.json)

## Functional and accessibility checks

- `node site-source/build.cjs` regenerated the complete site. `node --check demo/website/script.js` and `git diff --check` passed. No application compilation, dependency or lint configuration exists.
- `tests/public-website.cjs` passed against the local implementation. Nine main templates fit widths 360, 390, 768, 1024, 1280, 1440 and 1920. All 36 pages also fit 320 CSS pixels. The test covers historic public hash targets, menu/Escape, filter URL reload and Back, empty results, case-insensitive lookup, an article and sports profile, event classification on 3 December, gallery navigation and focus return, required fields, encoded mailto and portal entry.
- Public-only browsing in an isolated context wrote zero local storage keys. The existing desk regression suite passed at 360, 390, 768, 1024, 1366 and 1440, including correction/resubmission, selection/reserve, reload, reset and legacy fixture migration.
- All 42 distinct internal link/asset URLs returned success. Clean directory URLs resolve with or without the slash on the implementation server, and a missing article returned HTTP 404. Public source referrals require editorial link revalidation before launch.
- axe-core 4.10.3, WCAG 2 A/AA, 2.1 AA and 2.2 AA tags, found zero reported violations on the 36 default desktop pages. Verified no-JavaScript mobile navigation and readable static listings. Opening news directly from disk and searching for Dakar returned one result. Manual assistive-technology and cross-engine checks remain open.
- Reviewed actual desktop/mobile renders against the approved mock-up. A follow-up mobile lab pass identified a small archive link target and a late-appearing filter toolbar. Enlarging the link and reserving space for controls brought newsroom median lab CLS to zero.

## Mobile lab medians

Three headless Chrome Lighthouse 13.7.0 runs per page using default mobile simulation on loopback. Baseline images came from remote hosts. Static implementation assets load locally. These measurements describe this machine and network configuration.

| Page | Performance | Accessibility | SEO | LCP | CLS | Transfer |
|---|---:|---:|---:|---:|---:|---:|
| Original homepage | 57 | 100 | 63 | 6.90 s | 0 | ~1.82 MiB |
| Implemented homepage | 100 | 100 | 63 | 0.91 s | 0 | 28.0 KiB |
| Implemented newsroom | 97 | 100 | 63 | 0.95 s | 0 | 26.8 KiB |

Preview pages intentionally opt out of indexing. Production SEO and field performance await an approved public domain and traffic. Gallery covers remain illustrated while genuine photos await permission. See [known issues](10-known-issues.md) and [release and rollback](08-release-and-rollback.md).
