# Website verification — 2 December 2026

Version: **0.1.0**. This records local source/export checks, not a public hosting or search-ranking certification.

## Passed

- Next.js 16.4.6 production build and static export.
- TypeScript `tsc --noEmit`.
- Dependency installation audit: 33 packages audited, no reported vulnerabilities.
- 77 layout states: 11 routes at seven viewport sizes (320×568, 375×812, 412×915, 768×1024, 1024×768, 1440×900, 2560×1440).
- One H1 per page, bundled display font, no horizontal document overflow and loaded content images.
- Page titles, descriptions, canonical URLs, Open Graph image references, Organization structured data and preview noindex tags.
- Eight internal navigation destinations resolve to exported files.
- Mobile navigation opens and reaches the game list; product/support navigation works; support FAQ expands.
- Missing paths return the actual exported 404 page with status 404.
- Product content is present with JavaScript disabled.
- Private robots configuration, empty preview sitemap, root app-ads.txt and version manifest.
- No browser page errors or attempted third-party asset/tracker requests in the file-based checks.
- The supplied logo was inspected against its logo-only export; the original source is preserved.

Evidence: `artifacts/qa/report.json` and screenshot files in the same directory. Build/install logs are in the parent project's `artifacts/starbity-*.log`.

## Verification limits

The local preview server responded HTTP 200 to a host-side check, but the automated browser could not complete loopback navigation in this execution environment. The final browser checks therefore used `--files`, fulfilling requests from the actual exported `out/` directory. This verifies rendered pages and client navigation against the export, not public DNS, TLS, hosting headers, indexing or a remote deployment.

Public contacts, exact owned domain, optional social URLs and final host/privacy details remain unset. Public release checks deliberately report them as pending. Source upload to the optional private Sites preview was blocked by automatic approval review because explicit permission for that external destination was missing. No source or website deployment was uploaded through that workflow.

## Before public launch

Configure real values, rebuild, inspect the actual deployed domain, confirm robots/canonicals/sitemap use it, test real contact links and app-ads.txt crawling, and review host logging/privacy. Keep public indexing off until those checks pass.
