# Redesign verification

## Baseline

The repository has no package manifest, configured lint/type checker, unit runner or compilation step. The prior local Playwright walkthrough passed at 1440px. Its immediate read after reset intermittently saw the previous state at 390px. The new test waits for observable storage restoration after the native dialog closes.

## Commands and coverage

- node --check demo/app.js validates JavaScript syntax.
- node tests/redesign.cjs runs the walkthrough using Playwright and installed Chrome. The tool runtime supplied Playwright via NODE_PATH. LNOC_TEST_URL can target a preview server. Use a fresh synthetic browser context.
- git diff --check checks the implementation diff for whitespace errors.

Chrome checks covered 360, 390, 768, 1024, 1366 and 1440 CSS pixels. Checked six direct routes, document overflow, role entry by keyboard, save/refresh, search with and without matches, record selection, required correction note, escaped note display, correction/resubmission, verification, nomination, selection, reserve, derived counts and persistence. Checked drawer Escape/focus return, desktop sidebar collapse/expand, reset cancellation, keyboard confirmation and restoration of the five initial states. The browser checks monitor uncaught page errors.

[Screen captures](qa/redesign/) include four baseline views and fourteen final desktop/mobile views of the entry, overview, four workspaces and reset confirmation. Compared representative final images to the supplied visual references and baseline. The design uses semantic tables, native controls, labelled dialogs, text status labels, visible focus, local assets and no animation.

Manual screen-reader testing, assistive-technology certification, real-device testing and cross-browser testing are outstanding. Reviewed behavior applies to the client-side demo.
