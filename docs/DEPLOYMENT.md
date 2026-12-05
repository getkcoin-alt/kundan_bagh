# Kundan Bagh: development and deployment

## Actual project architecture

The application uses TypeScript, React, Tailwind CSS and Next.js App Router conventions. Two build paths share the same pages and components: **Vinext on Cloudflare for Sites**, and **native Next.js for Vercel**. Important page content is rendered on the server or prerendered; menu browsing, gallery controls, contact interactions and consent use focused client components. The Places photo routes run on the server.

This is a ChatGPT Site with project ID `appgprj_6b141127f9e88191a5e9c39cec9983d6`. The source manifest is `.openai/hosting.json`. It deliberately omits `static`: the deployed output is a Worker, not a static export. Preserve the `sites()` integration in `vite.config.ts` and the starter's framework scripts.

The reserved Site origin is `https://kundan-bagh-dining-courtyard.foxypeanut.chatgpt.site`. This document does not by itself confirm deployment; use the final deployment receipt and technical validation report for that status.

## Local development

Use **Node.js 24.x**, matching the pinned `package.json` engine and tested migration runtime. Select **Node 24.x** in Vercel project settings as well.

For the existing Sites build, use the project's installation workflow and scripts:

```sh
npm run install:ci
npm run dev
```

The ChatGPT managed environment has a supported Sites installer and preview daemon. In that environment, use the Sites helpers rather than creating a competing preview server. The owning agent's workflow uses `sites-preview start` with this checkout's absolute path for internal browser QA.

For type validation and the production build:

```sh
npx tsc --noEmit
npm run build
```

The production build emits `dist/server/index.js` and the corresponding client assets/deployment metadata. `npm run start` runs the built Worker locally using Wrangler. Do not substitute a static directory in the hosting manifest while the Google Places routes are required.

## Configuration

Copy the variable names from `.env.example` into the appropriate local and production environment settings. Do not commit populated credentials.

| Variable | Purpose | Exposure |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical HTTPS origin | Public, built into page configuration |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Explicit launch switch; defaults to false | Public |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional genuine GA4 ID | Public identifier |
| `NEXT_PUBLIC_GTM_ID` | Optional genuine GTM container ID | Public identifier |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console verification value | Public identifier |
| `GOOGLE_PLACES_API_KEY` | Restricted Places API (New) server credential | Server secret |
| `GOOGLE_PLACE_ID` | Owner-verified restaurant Place ID | Server configuration |

`NEXT_PUBLIC_` variables are public configuration, not a secure place for secrets. They may be resolved during a build; set them before building and verify the rendered result after deployment. The Places key must be available to the deployed Worker or Vercel Function at runtime. It is never sent as a browser environment variable or embedded in public photo URLs. Review `docs/GOOGLE_PLACES.md` before enabling Google API access.

If both analytics identifiers are provided, the current component uses the GTM container. Configure only the intended analytics tags in that container, review consent behavior, and check for duplicate measurements. No analytics script loads until the visitor opts in.

## Sites publication

1. Preserve the existing project ID and the Site's intended audience.
2. Finish content changes, type checks and the production build; review actual errors before proceeding.
3. Use the supported Sites source workflow to synchronize the source, commit it, and package the matching build archive with `.openai/hosting.json`.
4. Save and deploy that exact source version and archive through Sites. Keep the archive unchanged until the save succeeds.
5. Check the returned deployment status. A reserved URL is not evidence of a successful publication.
6. Confirm the deployment result and inspect the final route responses, metadata and configured interactions.

The initial review site is owner-private and `noindex`. Publishing publicly and enabling search indexing are separate decisions. Do not change the audience merely to overcome a deployment problem.

## Public domain launch

Follow `docs/OWNER_CHECKLIST.md` before enabling discovery. Attach the approved custom domain through the selected host's domain management, apply its returned DNS records and wait for domain/certificate validation. Change `NEXT_PUBLIC_SITE_URL` to that exact HTTPS origin, rebuild and deploy. Enable `NEXT_PUBLIC_ALLOW_INDEXING=true` only once public launch is approved, and inspect the live sitemap, canonical URLs and robots metadata.

Verify Google Search Console and link the public website/menu from the correct Business Profile. The project contains setup hooks and instructions; those external account configurations do not happen automatically.

## Native Next.js deployment on Vercel

The connected project is **kundan-bagh** in the **gitkcoin** Vercel team. Its production alias is https://kundan-bagh.vercel.app, linked to `getkcoin-alt/kundan_bagh` on GitHub with `main` as the production branch. Pushes to that branch trigger deployments automatically. The project uses Node.js 24.x; `NEXT_PUBLIC_SITE_URL` is set to the production alias and `NEXT_PUBLIC_ALLOW_INDEXING=false`.

Vercel Authentication is currently enabled with `all_except_custom_domains`, so the Vercel URLs require authorized access. Search indexing and deployment access are separate controls. See `VERCEL_VALIDATION.md` for the confirmed release and HTTP results.

The repository includes an additional native Next.js build without replacing the existing Sites workflow:

| Purpose | Sites / Cloudflare | Native Next.js / Vercel |
| --- | --- | --- |
| Development | `npm run dev` | `npm run dev:vercel` |
| Production build | `npm run build` | `npm run build:vercel` |
| Serve a local build | `npm start` | `npm run start:vercel` |
| Build output | `dist/` | `.next/` |
| Host configuration | `.openai/hosting.json`, `vite.config.ts` | `vercel.json`, `next.config.mjs` |
| TypeScript configuration | `tsconfig.json` | `tsconfig.vercel.json` |

For a standalone native build:

```sh
npm ci --include=dev --no-audit --no-fund
npm run lint
npm test
npm run build:vercel
```

The native build performs application type checks using `tsconfig.vercel.json`, excluding Worker and Sites-only tooling. Next regenerates its ignored `next-env.d.ts`; do not ship an existing Vinext-generated version. `.vercelignore` excludes that file, secrets, dependencies and generated workspace output from uploads. `.vercel/` is Git-ignored.

Deployment steps:

1. Verify the intended Vercel team, project and source version. Use the Next.js framework; `vercel.json` supplies `npm run build:vercel` and the installation command.
2. Set `NEXT_PUBLIC_SITE_URL` to the **exact HTTPS canonical origin** for the selected Vercel alias or approved domain before building. Leaving it unset retains the original ChatGPT Site fallback. Do not copy a proposed URL until Vercel has assigned the actual alias.
3. Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` for this review release. Public accessibility and search indexing are separate settings; a noindex tag is not access control.
4. Add only genuine optional analytics identifiers and owner-verified Google Places credentials to the intended environments. Leave unavailable integrations unconfigured. Redeploy after changing these values, including Places credentials: gallery availability can be determined during prerendering.
5. Deploy through the authenticated Vercel integration or CLI. A completed build is not proof that deployment succeeded; inspect Vercel's final status and assigned URL.
6. Verify live page responses, canonical URLs, noindex state, assets, navigation, API error/fallback behavior and response headers on Vercel.

`next.config.mjs` reproduces the Worker security headers for native Next.js, while preserving the Places API's stricter referrer and caching policies. Both Places routes explicitly use the Node.js runtime. Metadata requests allow up to 30 seconds; photo delivery allows up to 60 seconds. Each upstream request is still bounded to 12 seconds, and buffered photographs are capped at **4 MiB** to stay below Vercel's documented 4.5 MB buffered response limit. See the [official response-limit documentation](https://vercel.com/docs/errors/function_response_payload_too_large).

This section describes the implemented configuration. Consult the final deployment receipt and validation report for actual native build and hosting outcomes. A static export alone will not serve the Places API routes.

## Update routine

Business details, menu items and owner photo metadata live in `config/business.ts`. Add approved content, preserve source/verification records, and redeploy. Never commit Google Maps photo response data into `public/`. Keep photo licence and author credits intact. Update the privacy/terms copy when the data flow or services change.

The technical validation report records actual checks and limitations; this document does not assert unmeasured Lighthouse scores or live Core Web Vitals.

## Integration safeguards

Use full international telephone and WhatsApp numbers including country code; malformed values intentionally hide the action. Direct GA4 is the simplest optional analytics setup. If using GTM, configure the container's consent template to consume `analytics_consent_update`, `analytics_consent` and `advertising_consent`, preserving advertising consent as denied unless a separately authorised consent flow is implemented. Verify that configured tags honour revocation.

The current CSP only restricts `base-uri` and `object-src`. A more restrictive final policy must account for the actual hosting, analytics and Google embed/photography origins before enforcement. No configuration-dependent live service is claimed tested until its genuine values are supplied.
