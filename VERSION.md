# Starbit Y website — version 0.1.3

Release date: **3 December 2026**
Status: **Local/private preview preparation; no public launch**

## 0.1.3 — 3 December 2026

Added explicit assets-only Wrangler configuration for the existing `starbity` Cloudflare Worker. The deploy step serves the prebuilt `out` directory with nested HTML route handling and real 404 responses, instead of automatically choosing an OpenNext server adapter. No Worker application entry point, database or new backend is introduced. Wrangler is pinned in the website lockfile. Build and deploy remain separate CI steps. The assigned Cloudflare address and intentional public indexing remain pending.

## 0.1.1 — 2 December 2026

Public exports now require the selected hosting provider, its privacy URL and reviewed data-retention wording. The website policy shows these real details instead of publishing the unfinished hosting placeholder. Public-domain/contact validation is shared by the build and release checker. The visual design is unchanged.

## 0.1.2 — 3 December 2026

Added the approved `starbityworks@gmail.com` inbox for contact, support and privacy requests. Stored public contact and Cloudflare Pages hosting defaults in the website source so Git-connected builds do not require an untracked environment file for those values. Added the Cloudflare privacy link and cautious provider-retention wording without inventing a fixed log-retention period. The website policy identifies Gmail as the enquiry email provider. Public release still requires the actual assigned HTTPS address and intentional indexing; a purchased domain is optional. No public deployment or APK build is included in this change.

## Included

- Next.js 16.4.6 App Router, React 19.3.1 and TypeScript.
- A separate Starbit Y studio homepage, game collection, About and Contact pages.
- Rollo Racer product page preserving the approved Sakura/car art direction.
- Separate website privacy, game privacy and game support routes.
- Compatibility routes for the original `/rollo-racer/` URLs.
- Faithful logo-only SVG trace, favicon sizes, preserved original logo and provenance.
- Responsive phone, tablet and desktop layouts, native mobile navigation and FAQ controls.
- Per-page metadata, canonicals, social share images, structured data, sitemap and robots settings.
- Static export, local preview, release guards and deployment/domain instructions.

## Pending owner details

Actual assigned Cloudflare website address (or an owned custom domain), intentional public release and optional social channel URLs. Contact and the selected Cloudflare Pages/Gmail services are now configured. Rollo Racer has no public Google Play listing configured, so the website does not invent a download link or rating.

## Updating the version

Update `package.json`, the lockfile and this file together. Record the concrete change and date. Rebuild to refresh `public/version.json`, inspect the site, and repeat relevant checks. A website version is independent of the Android game version.
