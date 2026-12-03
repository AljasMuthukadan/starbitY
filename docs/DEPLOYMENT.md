# Deployment and domain connection

The website supports ordinary static hosting. Buying a domain and hosting the website are separate steps. No domain has been purchased or connected by this project.

The owner supplied the live address **`https://starbity.aljasmuthukadan.workers.dev/`** on 3 December 2026. It and the approved public release mode are now stored in `src/data/public-config.json`. Git-connected production builds work without adding a local `.env` file. If the Cloudflare build dashboard contains older `SITE_URL` or `SITE_PUBLIC` overrides, remove them or set them to the supplied address and `true`. Explicit `SITE_PUBLIC=false` is retained for intentional previews. Verify the resulting live `version.json`, policy pages, sitemap and robots after deployment. Custom-domain purchase is optional.

The existing Cloudflare project is `starbity`. It can serve this site's static export through Workers Static Assets using the checked-in `wrangler.jsonc`. A purchased domain is optional. The approved public inbox is `starbityworks@gmail.com` for contact, support and privacy. Public contact and hosting disclosure defaults are stored in `src/data/public-config.json`, with optional environment overrides. For a public launch, supply the actual assigned `SITE_URL` and set `SITE_PUBLIC=true` only after that address and the policy pages have been checked. Do not use a guessed project address.

## Existing Workers project: corrected static deployment

In **Workers & Pages → starbity → Settings → Build**, use:

| Setting | Value |
|---|---|
| Repository | `AljasMuthukadan/starbitY` |
| Production branch | `main` |
| Root | Repository root (blank or `/` in the dashboard) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |

The repository's `wrangler.jsonc` explicitly selects `out` as the static asset directory. It has no application `main` script and no OpenNext custom build command. The worker name matches the existing `starbity` project. Do not add `@opennextjs/cloudflare`, run `npx opennextjs-cloudflare build`, or change the Next.js `output: 'export'` setting for this static site.

For a local authenticated deployment, `npm run deploy` builds before invoking Wrangler. `npm run deploy:check` builds and performs a dry-run package check without publishing. The dashboard's two commands above avoid building twice. Cloudflare account/Git authorization remains in Cloudflare, never in a committed `.env` file.

Workers assigns a `workers.dev` address; Pages assigns a `pages.dev` address. Use the actual address returned by the selected project. The site and validation support either hostname. Once available, set that complete HTTPS address as the build variable `SITE_URL`, check the policy pages, then intentionally enable `SITE_PUBLIC=true` and rebuild. Ordinary static assets do not require a database or application server.

## Recommended launch order

1. Choose the exact domain, purchase it through your chosen registrar, and retain control of its DNS.
2. Create one public inbox for enquiries/support/privacy, or separate addresses if desired. Keep the Play Console/payment login private.
3. Supply the real domain and inbox through build environment variables. Review the company website privacy text for the selected hosting provider and email provider.
4. Build the site, deploy the contents of `out/`, and connect the domain using the exact DNS records shown by that host. Do not invent an A/CNAME target from another provider's example.
5. Wait for DNS and HTTPS activation. Choose one canonical host (apex or `www`), redirect the other at the host, and rebuild with that canonical HTTPS `SITE_URL`.
6. Verify every game page, support/policy URL, favicon, sitemap, robots and root `/app-ads.txt` over the actual domain.

## Build variables

```text
SITE_URL=https://YOUR-OWNED-DOMAIN
CONTACT_EMAIL=YOUR-PUBLIC-INBOX
SUPPORT_EMAIL=YOUR-PUBLIC-INBOX
PRIVACY_EMAIL=YOUR-PUBLIC-INBOX
HOSTING_PROVIDER=YOUR-SELECTED-HOST
HOSTING_PRIVACY_URL=THE-HOSTS-REAL-HTTPS-PRIVACY-URL
HOSTING_DATA_RETENTION=REVIEWED-DESCRIPTION-OF-THE-ACTUAL-LOG-RETENTION-SETTINGS
SITE_PUBLIC=true
NEXT_TELEMETRY_DISABLED=1
```

These are illustrative names, not real configured values. The same inbox may serve all three contact roles. Do not put passwords into these public contact variables.

Run `npm ci`, then `npm run build`. Output: `out/`. The host needs to serve nested `index.html` files for trailing-slash paths and return `404.html` with status 404 for missing paths. Do not configure all missing pages to return the homepage with status 200.

## Hosting options

### Cloudflare Pages setup for this project

Cloudflare Pages supports this existing Next.js static export. This is the proposed host; no Cloudflare account, repository or domain has been configured remotely.

1. Create or sign in to your own Cloudflare and GitHub accounts. Select a dedicated website repository containing the contents of `starbitY`, with `package.json` at the repository root. Keep the parent game project out of that repository.
2. In Cloudflare, open **Workers & Pages**, continue to **Pages**, and choose **Import an existing Git repository**. Grant access only to the selected website repository.
3. Use the following build settings. Override the preset's build command so our publication checks run before Next.js exports the site:

| Setting | Value |
|---|---|
| Framework preset | Next.js (Static HTML Export) |
| Production branch | The repository's chosen production branch, normally `main` |
| Root directory | Repository root when it contains the contents of `starbitY` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | A current supported Node version satisfying `>=22.12.0`; use the same version for local and hosted builds |

4. Add the real build variables listed above. A production build needs the actual public inbox, canonical URL and reviewed host privacy/retention information. Preview builds must keep `SITE_PUBLIC=false`; do not turn publication checks off to bypass missing information.
5. Deploy, then open the returned `pages.dev` address. This address is assigned by Cloudflare; no deployment address has been reserved here.
6. In that Pages project, choose **Custom domains → Set up a custom domain**. For an apex domain, add the domain to the same Cloudflare account and use Cloudflare's assigned nameservers at your registrar. For a subdomain such as `www`, follow the returned CNAME instructions. Add the custom domain in Pages before creating a manual CNAME. Preserve existing mail and other DNS records.
7. Once DNS and HTTPS are active, verify the canonical domain, privacy/support pages, real 404 responses and `/app-ads.txt`. Add the verified website and privacy URLs to Play Console, then complete AdMob verification.

Cloudflare can automatically deploy pushes to the chosen production branch. Review changes before pushing there; other branches can provide previews. The domain registration and a custom mailbox are separate from hosting. No game server or database is needed for this website.

Official references checked 2 December 2026: [Next.js static exports on Pages](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/), [Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/), [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

- **A static hosting service:** upload `out/` or configure a repository build with root directory `starbitY`, build command `npm run build`, output `out`. No running Node server is required after export.
- **A Next.js-aware host such as Vercel:** import this folder/project, use its lockfile, set environment values and follow the host's static-export detection/build settings. Verify actual deployment output and custom-domain instructions in the provider dashboard.
- **An ordinary HTTPS web server:** serve the export directory with directory-index handling, correct MIME types and a 404 fallback. Configure HTTPS and canonical-host redirects outside Next.js.
- **Optional Sites preview:** `.openai/hosting.json` retains the registered private project ID. No source has been uploaded or deployment completed. Sending the website source/assets to that external preview requires the owner's explicit approval following the automatic review block encountered during preparation.

For a dedicated website repository, include only this `starbitY` project's source and approved website assets. Exclude `node_modules`, `.next`, local environment files, QA artifacts and the parent Rollo Racer project. Importing the parent game repository into a host would grant that provider access to more than the website, so use a website-only repository unless you intentionally choose a monorepo deployment.

## Before enabling public indexing

### If Cloudflare runs OpenNext and the deployment fails

An error mentioning `npx opennextjs-cloudflare build` means that deployment is using a Workers/OpenNext path. This repository is already a Next.js static export and does not need that adapter. The final failure line alone does not reveal the underlying OpenNext exception. Use the existing Workers project's corrected static deployment settings above; moving to Pages is optional.

If you prefer Pages instead, go to **Workers & Pages → Create application → continue to Pages → Import an existing Git repository**, and select `AljasMuthukadan/starbitY`. Choose **Next.js (Static HTML Export)**, set the build command to **`npm run build`**, output to **`out`**, root to the repository root (blank), and production branch to **`main`**. Use a supported Node version satisfying the project's `>=22.12.0` requirement. Pages does not need a separate `wrangler deploy` or OpenNext deploy command for this export. Do not delete an existing project or change the framework just to retry the failed build.

After the Pages deployment returns its actual HTTPS address, configure `SITE_URL` to that exact address. Contact and hosting defaults are already in the source; set `SITE_PUBLIC=true` only after checking the assigned address and public policy pages. A first deployment without those two variables intentionally remains a noindex preview.

`npm run check:release -- --strict` checks required configuration. Public builds refuse missing domain/privacy contact. Also verify:

- No preview banner and no placeholder email remain.
- The real domain appears in canonical tags, social images and sitemap URLs.
- `robots.txt` allows public crawling, and pages no longer contain `noindex`.
- All public policy pages work without login and match actual game/site behaviour.
- app-ads.txt is at the root; confirm its publisher ID in AdMob and put this website in Play's developer-website field.
- Supply the actual Play listing link only after it exists. No test APK is offered as a production download.
- Check host security headers, access logging, backups and retention. Configure redirects at the host rather than using unsupported static-export middleware.

Use a restrictive Permissions Policy for unused camera/microphone/geolocation features, `X-Content-Type-Options: nosniff`, and an appropriate Referrer Policy. Next's static bootstrap contains inline scripts, so test any CSP carefully; do not paste a policy that breaks hydration or hosting previews.

## Official technical references

- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Next.js production checklist](https://nextjs.org/docs/app/guides/production-checklist)
- [Google app-ads.txt setup](https://support.google.com/admob/answer/9363762?hl=en-GB)
