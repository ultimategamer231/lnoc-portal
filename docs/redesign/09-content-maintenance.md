# Maintaining the public site

Edit site-source/content.json for articles, events, sports, albums and leaders. Keep existing slugs stable so published links survive title edits. The generator uses editorial ordering for the homepage. When changing the lead, review the feature artwork and verify its subject.

- **News.** Supply a concise original summary, original press URL, publication date and category. Include event dates in the summary where relevant. Confirm any quoted facts with the linked source.
- **Sports.** Use the organization field for a named federation. An empty organization identifies a discipline. A missing source prompts readers to contact LNOC. Verify affiliation before adding a crest or contact.
- **Events.** Keep the source’s date wording in date, the filtering bounds in ISO start/end, and precision as day or window. Broad bounds are for sorting and filtering. End dates are inclusive. The UI checks the current Monrovia day without treating elapsed dates as confirmation that an event occurred. Add venue/source timezone handling if international schedules start carrying times.
- **Media.** Album entries use category and title. Covers are original illustrations, identified in the gallery and viewer. Link readers to the official archive. Before adding a photo, record its usage scope, event, credit, source, focal point and alt text. Create local responsive sizes.
- **People and contact.** Confirm displayed spellings, current offices and contact details directly with the committee. The mailto address displayed by the contact template also drives the form. Keep personal data from registration out of the public content.

Update shared shell and page templates in site-source/build.cjs. Public runtime files are demo/website/style.css, script.js and assets/. Regenerate with `node site-source/build.cjs`. Review both the source changes and the generated HTML. Never edit generated listings as the sole source of a content correction.

Run `node tests/public-website.cjs` against the loopback preview using LNOC_PUBLIC_URL. The separate `node tests/redesign.cjs` suite accepts LNOC_TEST_URL for a disposable meet desk. Both require Playwright and Chrome in the test environment. The old portal suite writes screenshots relative to its current directory, so run it from a temporary QA directory with docs/qa/redesign/ present if preserving earlier evidence.
