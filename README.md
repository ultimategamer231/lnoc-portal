# LNOC meet desk

Open **demo/index.html** in Chrome, Edge or Firefox. No install, account or network connection is required.

Choose an athlete, federation officer, LNOC reviewer or selection officer. Each role has sample work waiting. Switch roles to follow Ari Cole from draft to the entry list. Reset demo restores the fictional meet. The browser stores its own copy of the records.

[Demo plan](docs/DEMO_PLAN.md)

## Quick scenarios

| Workspace | Sample participant | Try this |
|---|---|---|
| Athlete | Ari Cole | Save a draft and submit it. |
| Athlete | Tess Rowan | Pick Tess in the demo athlete selector, read the correction, change to 200 m and resubmit. |
| Federation | Kai Dean or Lee Finn | Recommend Kai for verification or nominate Lee directly. |
| LNOC review | Morgan Gray or Robin Day | Verify one record and return the other with a correction note. |
| Selection | Drew Vale or Mika Shore | Select one and place the other on reserve. |
| Meet overview | Nia Wren and Ellis Hart | Inspect the starting entry and reserve lists, then compare them after a decision. |

The 100 fictional athletes represent eight clubs in eight counties and eight track and field disciplines. The register covers every supported state. Choose any athlete in the demo athlete selector to inspect their record. Existing decisions on the original five participants carry forward when the expanded demo loads.

## Public website preview

Run `node docs/redesign/preview-server.cjs` and open http://127.0.0.1:4179/website/. The public site uses static HTML and local illustrations. Follow Meet portal to enter the existing demo. The enquiry form opens a draft in your mail application.

Edit editorial records in `site-source/content.json` and shared templates in `site-source/build.cjs`. Run `node site-source/build.cjs` to regenerate the published HTML under `demo/website/`. The public site requires no package installation or server-side rendering.

[Local QA report](docs/redesign/07-qa-report.md) · [Release and rollback](docs/redesign/08-release-and-rollback.md) · [Content maintenance](docs/redesign/09-content-maintenance.md)
