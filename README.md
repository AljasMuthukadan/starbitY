# Starbit Y website

Independent Next.js company website, version **0.1.4**. Rollo Racer is the first game. The company site is separate from the Android game and does not build an APK.

## Start

Use Node.js 22.12 or newer in this folder:

```text
npm ci
npm run dev
```

Open `http://127.0.0.1:5188`. For a production-style local preview:

```text
npm run build
npm run preview
```

`next build` exports prerendered HTML, assets and route files to `out/`. No database, server account, API secret or continuous Node.js server is required by the exported site.

## Routes

| Route | Purpose |
|---|---|
| `/` | Starbit Y studio homepage |
| `/games/` | Game collection |
| `/games/rollo-racer/` | Dedicated Rollo Racer product page |
| `/games/rollo-racer/privacy/` | Game-specific privacy policy |
| `/games/rollo-racer/support/` | Game-specific player support |
| `/about/` | Studio introduction |
| `/contact/` | Enquiries, support and privacy contact |
| `/privacy/` | Website privacy, separate from game data handling |
| `/rollo-racer/` and its privacy/support subroutes | Compatibility pages with canonical metadata pointing to `/games/rollo-racer/` routes |
| `/app-ads.txt` | AdMob publisher authorization at the company root |
| `/robots.txt`, `/sitemap.xml` | Indexing configuration |

## Public details

The approved production URL, public release mode, contact inbox and Cloudflare static hosting information are stored in `src/data/public-config.json`; these are public configuration, not credentials. Environment settings can override them. Copy `.env.example` to `.env.local` only if needed for local builds, or enter build variables in the Cloudflare dashboard. Supply only real public details. Never put a Play Console password, payment login, Android signing key or signing password here.

- `SITE_URL`: the actual assigned HTTPS `pages.dev` address or a purchased custom domain, with no product path.
- `CONTACT_EMAIL`: public general-enquiries inbox.
- `SUPPORT_EMAIL`: optional separate support inbox; falls back to the contact inbox.
- `PRIVACY_EMAIL`: optional separate privacy inbox; falls back to support/contact.
- `INSTAGRAM_URL`, `YOUTUBE_URL`: actual channel URLs, if desired.
- `SITE_PUBLIC`: keep `false` for preview; set `true` only after reviewing the domain, contacts and policies.

One monitored public inbox can handle support and privacy. Keep the Console/payment login private. The approved public inbox is starbityworks@gmail.com. A separate privacy inbox or purchased domain is not required. No social handle, location or legal registration has been invented.

The checked-in `wrangler.jsonc` deploys `out/` to the existing `starbity` Worker as static assets. Use `npm run deploy:check` for a non-publishing build/package check. Cloudflare Git builds use `npm run build` followed by `npx wrangler deploy`; no OpenNext adapter is needed.

Production export uses the process environment or Next's standard environment files, including `.env.local` and `.env.production.local`. The prebuild check loads those settings before validating a public export. A private export uses the registered preview origin for metadata and remains noindex. See [deployment](docs/DEPLOYMENT.md).

## Project layout

```text
src/app/                App Router pages, metadata, sitemap, robots, 404
src/components/         Header/footer, exact brand mark, game/support/policy layouts
src/data/               Studio settings, game registry, brand paths, game policy snapshot
src/fonts/              Locally hosted Barlow fonts
public/brand/           Logo-only SVG/PNG favicon and font licence
public/images/          Optimized existing game artwork and social share images
branding/               Unchanged supplied logo and provenance (not served)
scripts/                Preparation, static preview, checks and artwork exports
docs/                   UI, architecture, deployment and release instructions
VERSION.md              Current website version and change record
.openai/hosting.json    Registered optional Sites identity; no credentials
```

## Content and future games

Game discovery is driven by `src/data/games.ts`. Add a game entry, its own product content, its own policy and support content, assets and metadata. Do not reuse Rollo Racer's privacy policy for a different game. The current dynamic privacy/support routes intentionally serve only Rollo Racer until another game's actual content is implemented. See [architecture](docs/ARCHITECTURE.md).

Rollo Racer's policy snapshot comes from the shared game policy in the parent repository. To refresh it during joint development, copy the reviewed `../config/privacy-policy.json` into `src/data/rollo-racer-privacy.json`, then rebuild. The deployed website is standalone and never reads outside this folder.

## Checks and SEO

```text
npm run check
npm run build
npm run preview
npm run test:site
npm run check:release
```

The check script expects a running preview and installed Chrome (`channel: chrome`). Playwright browser installation can be configured separately if Chrome is unavailable. Tests cover routes, asset loading, no horizontal overflow, navigation/FAQ interactions, metadata, canonical URLs and default noindex protection.

If the execution environment blocks browser loopback connections, `npm run test:site -- --files` validates the actual exported files by locally fulfilling browser requests. That mode verifies the export and interactions, not a live domain or hosting configuration.

Pages are server-rendered at build time, have per-page descriptions/canonicals, Open Graph/Twitter images, semantic headings, a sitemap and Organization/WebSite/VideoGame/Breadcrumb structured data. Fonts are local. No search ranking or Google approval is promised. The approved production address is https://starbity.aljasmuthukadan.workers.dev/. Public builds allow indexing; use SITE_PUBLIC=false for intentional noindex previews.

The artwork script exports web-sized images from the existing approved game art and traces the supplied geometric company symbol. The 2048px original is preserved in `branding/`. To rerun it from the Rollo Racer repository layout: `node scripts/prepare-artwork.mjs`.
# starbitY
