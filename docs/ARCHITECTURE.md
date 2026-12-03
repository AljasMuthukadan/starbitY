# Website architecture

This is an independent static Next.js website. The Android game, keystores, payments, player saves and AdMob SDK are not part of this application.

```text
Owner's public configuration + game registry + reviewed content
                         |
                    Next.js build
                         |
          HTML pages + CSS/JS + local fonts/images
                         |
                    Static HTTPS host
                         |
        Browser navigation / FAQ / optional mail links
```

Most components are Server Components, prerendered at build time. Mobile navigation and support FAQs use native `<details>` controls. There are no Server Actions, API routes, user accounts, database, analytics SDKs, ad SDKs or form submissions.

The root layout owns branding, navigation, footer, local font loading and Organization schema. `src/lib/seo.tsx` provides per-page metadata and safe JSON-LD serialization. The game registry drives game discovery and static route generation. Product-specific copy and privacy are explicit so that adding a future game cannot silently inherit another game's data practices.

`SITE_PUBLIC=false` keeps preview pages noindex, robots blocked and sitemap empty. Public builds require an actual HTTPS domain and monitored public email. A custom domain requires a rebuild so canonical/social/sitemap URLs agree with it.

Legacy Rollo Racer paths remain accessible with canonical metadata pointing at the game-directory routes. They are not added to the canonical sitemap. Unknown routes return the exported 404 page with HTTP 404 from the local preview or a correctly configured static host.

## Future game procedure

1. Add a real game to the registry and supply optimized assets with usage rights.
2. Add that game's specific product component/content; use a new template if it is not a racing game.
3. Add its own support answers and privacy policy. Extend the dynamic support/privacy routes explicitly.
4. Verify static params, metadata, structured data and sitemap entries.
5. Test the new pages and every existing game link before deployment.

## Privacy and security

All assets/fonts are served from the same site. Public contact values are build configuration, not private credentials. No payment login, Console credentials, keystore, tokens or parent game source should be uploaded with the website.

Set `NEXT_TELEMETRY_DISABLED=1` as shown in the environment example and deployment guide to disable Next's build-tool telemetry. Build-time tooling is separate from visitor data handling. Confirm the chosen host's access logging, retention and headers before public launch; update website privacy accordingly.
