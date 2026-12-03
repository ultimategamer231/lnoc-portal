# Local preview, release and rollback

The implementation is in demo/website/ on design/public-site-review. Current local review URL is http://127.0.0.1:4180/website/. The meet desk is at http://127.0.0.1:4180/index.html#home.

To restart that preview in PowerShell from the repository root:

```powershell
$env:LNOC_PREVIEW_PORT='4180'
node docs/redesign/preview-server.cjs
```

Use an available loopback port if another process already owns 4180. The optional /review/ route serves the earlier design prototype. The two pages can be compared on the same server.

Vercel's existing output directory is demo/. Generated public HTML is checked into the working tree, so hosting needs no package manager or server-side runtime. Once editorial, accessible interaction and release approvals are in place, generate and inspect the output, review the public diff, run both browser suites on staging and capture the release revision. Keep the prototype noindex and concept label while approval is pending. Confirm indexing, domain, metadata, rights, recipient and production authorization independently.

For rollback after a release, select the prior approved deployment or revert the public redesign commit(s) on a new branch and verify them on staging. Check /website/, /index.html#home and both return links. Test with a disposable fictional fixture including a saved decision. Keep the stored meet records and the existing portal files intact during rollback.
