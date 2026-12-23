# Kundan Bagh — The Dining Courtyard

A responsive restaurant website for **Kundan Bagh, Falna, Rajasthan**, built around the supplied official logo, forest greens, warm ivory, antique gold and self-hosted editorial typography.

The site uses owner-approved menu items, prices and location details. The Google Maps link supplied on 23 December 2026 confirms Kundan Bagh at Bali Road, Shri Sela, Bali, Rajasthan 306701. Unconfirmed hours, facilities and contact numbers remain unpublished.

## Hosting

- Website: https://kundan-bagh.vercel.app
- Source: https://github.com/getkcoin-alt/kundan_bagh
- Production branch: `main`; Vercel automatically deploys pushes to this branch.
- Runtime: native Next.js on Node.js 24.x.
- Review release: search indexing is off. Vercel Authentication currently protects the Vercel URLs.
- Deployment evidence: [Vercel validation](docs/VERCEL_VALIDATION.md).

## Stack and rendering

- TypeScript, React and Next.js App Router conventions.
- Two deployment paths: Vinext/Vite with a Cloudflare Worker for Sites, or native Next.js for Vercel.
- Tailwind CSS plus the project's custom visual styles.
- Server-rendered page content; focused client components for navigation, menus, galleries, consent and reservation enquiries.
- Server-only Google Places (New) integration, with transient photo retrieval and attribution handling.
- Self-hosted Cormorant Garamond and Manrope fonts; optimized, properly credited regional travel images.

Both deployment paths retain server-side Places API routes; neither uses a static export. Preserve the existing framework scripts, `sites()` Vite integration, Worker entry point and `.openai/hosting.json` for Sites. Vercel uses `next.config.mjs`, `tsconfig.vercel.json` and the separate scripts below.

## Development

Use **Node.js 24.x**, matching the tested runtime and the pinned package engine. Select the same major in Vercel project settings.

### Existing Sites workflow

```sh
npm run install:ci
cp .env.example .env.local
npm run dev
```

On a managed ChatGPT Sites workspace, use its supported installer and preview daemon rather than starting a second preview server. The regular scripts remain available for standalone development.

Keep optional credentials blank until they are available. `.env.local` and other populated environment files are ignored by Git; the non-secret `.env.example` is committed.

### Native Next.js / Vercel workflow

For standalone development and builds:

```sh
npm ci --include=dev --no-audit --no-fund
npm run dev:vercel
npm run build:vercel
npm run start:vercel
```

`dev:vercel`, `build:vercel` and `start:vercel` use native Next.js. `vercel.json` selects the Next.js framework and `build:vercel`; the original Sites scripts remain unchanged. The native build writes `.next/` and uses `tsconfig.vercel.json` to check application code without Cloudflare-only types. `.vercel/` is ignored by Git, and `.vercelignore` excludes local secrets, generated builds and workspace state from uploads. Do not start a second preview server inside a managed Sites preview session.

### Validation

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

- `typecheck`: TypeScript validation without emitting files.
- `lint`: ESLint with the official JavaScript and typescript-eslint recommended rules; warnings fail the command.
- `test`: Node's test runner for `tests/*.test.mjs`, with TypeScript transformation enabled.
- `build`: the supported Vinext/Cloudflare production build.
- `build:vercel`: the separate native Next.js production build.
- `npm start`: serves the built Worker locally using Wrangler after a successful build.
- `start:vercel`: serves a completed native Next.js build locally.

Linting is run through the ESLint CLI. It does not depend on the removed `next lint` command. Build, lint and tests are separate gates; a successful build alone does not prove that every gate passed.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Brand introduction, story, discovery sections and key visitor actions |
| `/menu` | Searchable, category-based menu using owner-approved data |
| `/gallery` | Authorized restaurant gallery and optional official Places photography |
| `/explore` | Useful regional travel information about Jawai and Ranakpur |
| `/visit` | Location, available contact methods, FAQs and reservation enquiry |
| `/privacy` | Actual privacy and analytics behavior, including consent settings |
| `/terms` | Website and third-party service terms |
| `/credits` | Photography and font attribution |
| `/robots.txt` | Robots rules controlled by the launch/indexing configuration |
| `/sitemap.xml` | Sitemap for the approved canonical origin and indexing state |
| `/api/places-photos` | Server-managed official Google Places gallery metadata |
| `/api/places-photo` | Server-managed transient photo delivery |

## Project structure

| Location | Responsibility |
| --- | --- |
| `app/` | Server-rendered pages, metadata routes, API routes and global styles |
| `components/` | Navigation, menu, gallery, visit, travel, brand and consent components |
| `config/business.ts` | Central restaurant facts, verification/source records, menu, gallery, FAQs and attractions |
| `lib/contact.ts` | Validated phone/WhatsApp links, map actions and enquiry-date handling |
| `lib/seo.ts` | Page metadata, canonical URLs, structured data and indexing controls |
| `lib/google-places.ts` | Restricted server-side Google API access, photo processing and safe errors |
| `lib/analytics.ts` | Consent-gated event tracking |
| `public/images/` | Official logo and licensed travel imagery |
| `public/fonts/` | Self-hosted font files and their complete licence notices |
| `worker/index.ts` | Worker entry point and response security headers |
| `next.config.mjs` | Native Next.js settings and response security headers |
| `tsconfig.vercel.json` | Application-focused native Next.js TypeScript configuration |
| `vercel.json` | Vercel framework, installation and build commands |
| `scripts/` | Supported installation, environment and framework tooling |
| `tests/` | Integration-boundary and behavior tests |
| `docs/` | Owner handover, deployment instructions and search strategy |

## Content and feature configuration

Edit `config/business.ts` to add approved business information. Keep source records and verification flags accurate.

1. The owner-confirmed Google Maps location is configured in `config/business.ts`. The location QR uses that exact share link and is available on `/visit`; downloadable assets are in `public/location/`. Coordinates, a new Place ID and an embed URL remain unset until verified. Do not reuse the former Papa’s listing ID for the new location.
2. Add the country-coded phone and WhatsApp numbers. Contact actions appear only when usable values are configured.
3. Add verified menu categories and items, including current INR prices, dietary labels and owner-approved photographs. Empty data produces an honest empty state.
4. Add authorized restaurant photos to `public/` and their metadata to `galleryPhotos`. Never copy Google Maps photos into the repository.
5. Add approved opening hours, cuisine, facilities and FAQs. Keep unverified claims hidden.

The reservation interaction prepares an enquiry for WhatsApp; it does not confirm a table, create a booking record or notify the restaurant on its own. The restaurant must respond to the visitor's enquiry.

## Environment

Use the documented names in `.env.example` for local and production configuration:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Approved HTTPS canonical origin |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Explicit public-launch indexing switch; keep `false` for review |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional genuine GA4 measurement ID |
| `NEXT_PUBLIC_GTM_ID` | Optional genuine GTM container ID |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Search Console verification value |
| `GOOGLE_PLACES_API_KEY` | Server-only restricted Places API (New) credential |
| `GOOGLE_PLACE_ID` | Owner-verified restaurant Place ID |

Variables beginning with `NEXT_PUBLIC_` are public configuration and may be embedded at build time. Never use that prefix for a secret. The Places API key must remain a server secret. If both analytics integrations are configured, the implementation prioritizes GTM; avoid duplicate measurements inside the container. Analytics loading requires visitor consent.

On Vercel, set `NEXT_PUBLIC_SITE_URL` to the exact HTTPS origin chosen as the site's canonical Vercel alias or custom domain **before building**. Otherwise the fallback still points to the original ChatGPT Site. Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` until the approved public launch. Add server credentials to the intended Vercel environments and redeploy after changing configuration; the gallery availability control can be determined during prerendering.

## Deployment and owner handover

Follow [Deployment instructions](docs/DEPLOYMENT.md) for both Sites/Cloudflare and native Next.js/Vercel workflows. Source and deployment must refer to the same reviewed version; Sites also requires the matching build archive. A reserved URL or completed local build is not a deployment receipt.

Review these documents before public launch:

- [Owner information checklist](docs/OWNER_CHECKLIST.md).
- [Google Business Profile checklist](docs/GOOGLE_BUSINESS_PROFILE.md).
- [Google Places configuration and attribution](docs/GOOGLE_PLACES.md).
- [Search, local discovery and AI readiness strategy](docs/SEARCH_STRATEGY.md).
- [Asset credits and licences](docs/ASSET_CREDITS.md).

The initial review site uses `noindex`. Public visibility, a custom domain, Search Console verification and live search indexing require their own completed configuration. The site does not guarantee rankings, rich results or inclusion in AI recommendations.

Vercel configuration is present alongside the preserved Sites pipeline. Check the final deployment receipt and validation report for actual build and hosting results. Places routes explicitly select the Node.js runtime, allow 30 seconds for gallery metadata and 60 seconds for a photograph, and cap buffered photograph responses at 4 MiB.

## References for lint configuration

- [typescript-eslint official quickstart](https://typescript-eslint.io/getting-started/).
- [Next.js ESLint documentation](https://nextjs.org/docs/app/api-reference/config/eslint).
