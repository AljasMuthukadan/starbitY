# Starbit Y website — version 0.1.4

Release date: **3 December 2026**
Status: **Public release configured for the supplied Cloudflare address**

## 0.1.4 — 3 December 2026

Configured the owner's deployed address, `https://starbity.aljasmuthukadan.workers.dev/`, as the production URL and enabled public indexing by default. Removed the obsolete private preview origin from website metadata. The public build removes draft labels and generates a sitemap using the real host. Explicit `SITE_PUBLIC=false` still allows noindex previews. Build metadata records the URL and publication mode, and the website checker now validates public or preview exports and an actual HTTPS deployment. The support inbox remains `starbityworks@gmail.com`. A post-export compatibility step also supplies the flat segment-prefetch filenames affected by Next.js’s Windows export issue; it is a no-op on correctly generated exports. The checked export has no failed prefetch requests.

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

Optional social channel URLs and the actual Google Play listing when available. The supplied Cloudflare address, public release, contact and selected Cloudflare/Gmail services are now configured. The website does not invent a download link or rating.

## Updating the version

Update `package.json`, the lockfile and this file together. Record the concrete change and date. Rebuild to refresh `public/version.json`, inspect the site, and repeat relevant checks. A website version is independent of the Android game version.
