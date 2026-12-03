# Route inventory and regression checklist

| Current address | Expected behavior | Observed baseline / release check |
|---|---|---|
| /website/ and #home | Public hero, previous/next, directory and portal entry | Next updated the slide indicator and previous returned. Stable editorial hero proposed for approval. |
| #about and #leadership | Committee history, recognition, first Games, four officers | Static history and JS-rendered leadership. Keep both entry anchors with links to complete pages. |
| #sports | Eight entries and an empty state | Searching handball showed one result. Unmatched query exposed the empty state. Preserve all eight disciplines. |
| #news | Eight summaries and category plus text filters | Olympics + Dakar yielded one story. Unmatched query exposed the empty state. Preserve archive links and distinguish event and publication dates. |
| #events | All/current/past tabs | Eleven total, eight past, three current/listed on audit date. Verify boundary dates, venue TBC and month-only ranges. |
| #gallery | Eight entries, three categories, native dialog | Development narrowed the set. ArrowRight moved to Handball, Escape closed and focus returned to the opener. Retain category and focus on close. |
| #contact | Required fields and email draft | Invalid empty form. Valid fictional input generated an encoded mailto URL. No email delivery tested. |
| /index.html#home and / | Role picker, return to website | Header link resolved to ../index.html#home and opened the picker. Public-only browsing left storage empty in fresh contexts. |
| #athlete, #federation, #review, #selection, #overview under the desk entry | Draft, submit, recommend, correct, resubmit, verify, nominate, select/reserve and view lists | Existing tests/redesign.cjs passed at 360, 390, 768, 1024, 1366 and 1440px. Includes mobile drawer/focus, invalid correction, queue filters, persistence, reset cancel/confirm, sorting and legacy five-record migration. |
| /demo and /demo/index.html | Existing Vercel redirects to / | Configuration reviewed. Preserve redirect rules. Loopback server serves static root and does not emulate Vercel. |

## Release checks

- Repeat the existing Playwright suite with LNOC_TEST_URL pointed at an isolated preview origin. Keep fixture state under lnoc-meet-demo-v1 and verify previously stored decisions survive. Never reset an owner browser.
- Check public section hashes, role hashes, direct nested pages, relative assets and return links after refresh, Back and Forward. Explicitly test a missing slug and mobile menu focus after navigation.
- Compare the complete eight sports, eight stories, eleven events, eight gallery records and four officers to the content inventory before any approved editorial removals.
- Check invalid email, valid draft text including special characters, and the offline experience. Verify that visiting public pages does not write registration storage.
- Capture 360/390/768/1024/1280/1440/1920 widths, 200% zoom, reduced motion, keyboard-only, screen-reader navigation and other supported engines. Test cleared assets under slow network and intentional failure. These are implementation acceptance checks.
