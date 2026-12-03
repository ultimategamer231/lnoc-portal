# Implementation plan for approval

**Recommended scope:** update the static public site within demo/website/. Keep the desk entry, business logic and Vercel output configuration in place. Pre-render public content so links and summaries work with JavaScript disabled. Add only lightweight enhancement for filters, menu and gallery.

| Sequence | Effort estimate | Dependency, risk and acceptance |
|---|---|---|
| 1. Content mapping and route fixtures | 1–2 engineer days | Owner approves direction. Create one reviewed content record per current entry. Map old anchors to actual home sections or a concise route link at the original ID. Confirm all portal links resolve to the exact role-picker route. |
| 2. Public shell and homepage | 2–3 days | Use approved tokens, brand and lead artwork. Build one shared header/footer and accessible disclosures. Test mobile navigation, image fallback and no-JS navigation. |
| 3. Static listings and details | 2–4 days | Depends on reviewed records and shell. Generate static directory index.html files under /website/news/, /website/events/ and /website/federations/ plus stable slug subdirectories. Include about/leadership, media and contact. Test direct loads, trailing slashes, 404, filters, Back/Forward and external sources. |
| 4. Media and editorial review | 1–2 days plus owner turnaround | Process only approved originals. Supply responsive dimensions, srcset and credit fields. Indicative budgets: 200–400KB desktop lead, 40–120KB thumbnails, smaller mobile. Keep abstract lead as fallback. |
| 5. Regression and release candidate | 2–3 days | Steps 2–4 complete. Re-run portal suite on isolated fixtures, full public interactions, accessibility, cross-engine layouts, slow network and three mobile lab runs. Record unmet checks for owner review. |

Dependency order is scope approval → content/route contract → public shell → pages → integration QA → separate release approval. Rights review can run alongside UI work. Estimate **8–14 engineer days** assuming prompt content decisions.

Store structured editorial records in the repository. Track stable slug, content type, publication state, source, verification date, rights and credit. Separate publication timestamps from event start/end, precision, zone and attendance status. A small local generation step can produce checked-in HTML so hosting remains static. Reuse the existing gallery/filter semantics and keep data out of portal storage.

## Optional scopes

- Real enquiry delivery, approximately 2–4 additional days after provider, recipient and privacy approval. Requires server-side validation, rate limits, accessible error reporting and verified test delivery.
- CMS, approximately 1–2 extra weeks for a small editorial workflow after discovery. Requires hosting, editor/publisher roles, draft isolation, media validation, backups and owner training. Keep publishing independent of registration.
- Public athlete profiles and documents depend first on rights, consent and a credible content owner. Estimate after inventory. Defer newsletter, live results and federation self-service.

## Acceptance and rollback

Retain the complete baseline capability checklist. Target Lighthouse mobile performance ≥90 and accessibility ≥95. Evaluate SEO ≥95 only in an approved indexing configuration. Measure three medians with external conditions recorded. Field goals are LCP ≤2.5s, INP ≤200ms and CLS ≤0.1. Confirm keyboard behavior, target size, 200% zoom and real-device layouts separately.

Use small public-only commits on the feature branch. Compare the desk files and storage key against a63cbcc and run the complete fixture suite before release. Keep previous static output and the known-good revision available. Roll back the public commits or promote the previous deployment on owner instruction, then verify both entry points and existing stored decisions. This plan introduces no data migration.
