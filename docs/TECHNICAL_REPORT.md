# Kundan Bagh — implementation and validation report

**Review date:** 5 December 2026 (Dubai).  
**Project:** Kundan Bagh — The Dining Courtyard, Falna, Rajasthan.  
**Current release:** private review website; public launch and search indexing remain separate owner decisions.

**Vercel migration:** a native Next.js build has subsequently been added and locally verified. See `VERCEL_VALIDATION.md` for its separate checks and hosting status; the original Sites findings below remain a record of that release.

## What was built

A complete server-rendered restaurant website with eight public-facing routes: Home (including Our Story), Menu, Gallery, Explore Nearby, Visit/Contact, Privacy, Terms and Image Credits. The visual system follows the supplied forest green, botanical green, antique gold and warm ivory palette. Cormorant Garamond and Manrope are self-hosted, with their full font licences included.

The original logo is copied unchanged. Its SHA-256 hash matches the uploaded file. The initial hero uses decorative botanical artwork and the official logo. Once an approved ambience or exterior photograph is added to the central gallery configuration, the homepage can automatically use that real restaurant photograph instead. The two existing travel photographs show Jawai Dam and Ranakpur Jain Temple, are credited visibly, and are never represented as restaurant photographs.

### Functional implementation

- Responsive navigation, keyboard-operable mobile dialog, Escape dismissal and a mobile action bar.
- Typed menu categories, dish descriptions, INR prices, verified dietary labels, approved popularity markers, optional allergens and photographs, category filtering, dish search and optional menu PDF.
- Owner-photo gallery categories, enlarged photograph dialog, previous/next navigation, keyboard handling, failed-image states and attribution.
- Official Google Places photo routes with server-only credentials, fresh photo references, individual source links, author attribution, bounded image retrieval and no-store responses.
- Verified Maps directions, click-to-load map embed, international telephone and WhatsApp links, and WhatsApp table enquiries with real calendar/future-time validation in India.
- Reservation enquiries open WhatsApp with a composed message; a table is never represented as booked by the website.
- Real review quotations can be configured only with a verification flag, permission basis and visible source. The review section stays hidden when no permitted content or verified review link is supplied. No rating schema is emitted.
- Consent-gated GA4 or GTM loading, conversion-event hooks and a privacy preference reset. No analytics identifiers are invented.
- Current business information is managed in `config/business.ts` rather than repeated across pages.

## Actual technology and deployment model

The original release uses Next.js App Router conventions, React, TypeScript, Tailwind CSS and Vinext's Vite build, deployed as a Cloudflare Worker through Sites. This is not a static screenshot or a single-file mockup. A subsequent native Next.js build supports Vercel; its separate validation and remote deployment status are recorded in `VERCEL_VALIDATION.md`.

Source manifest: `.openai/hosting.json`. Production Worker: `dist/server/index.js`. Client assets: `dist/client`. There are no database, file-upload or reservation-storage services in this version.

The runtime dependency list was reduced to Next.js, React, React DOM and Lucide. Required build and checking dependencies remain. Unused starter components were removed.

## Content accuracy and activation state

| Area | Current state |
| --- | --- |
| Brand, tagline, former name, Falna/Rajasthan locality | Owner-supplied and displayed |
| Exact street address, postal code and coordinates | Preserved as pending information; not publicly asserted |
| Maps | Clearly labelled name/locality search; precise navigation awaits the verified pin |
| Phone, WhatsApp, opening hours, cuisine, prices, facilities | Empty; relevant live claims and contact actions are hidden |
| Menu | Honest pending-menu state; no fabricated dishes or prices |
| Restaurant gallery | Honest pending-photography state; no copied Maps/listing images |
| Google Places | Implemented, inactive without credentials and verified Place ID |
| Reviews | No quotations, ratings or customer identities fabricated |
| Tourist distances and driving times | Omitted until restaurant origin and route are verified |
| Analytics and Search Console | Configuration points present; external properties not connected |
| Search indexing | Noindex/nofollow by default; empty preview sitemap |

The provided Ranakpur Road address is corroborated by directory records but has not been checked against the live Google Business Profile. The user brief explicitly requires that verification before publication. Directory hours, facilities and ratings have not been copied into operational content.

## Checks completed

### Build and source checks

- `npm run lint`: passed, zero warnings under the configured ESLint rules.
- `npm run typecheck`: passed.
- `npm test`: eight focused Places tests passed.
- Supported Sites production build: passed, including client, RSC, SSR and Worker outputs.
- Original-logo hash comparison: identical.
- Built client JavaScript contains no `GOOGLE_PLACES_API_KEY` identifier.
- Temporary responsive QA harness was removed before production packaging.

The Places tests exercise unconfigured operation without upstream calls, arbitrary-source/duplicate-parameter rejection, safe public metadata, missing-source attribution handling, stale-photo rejection, untrusted image host rejection, API-key separation and cross-site request rejection. These are automated controlled tests, not evidence that the restaurant's live Google account or photos are connected.

The build reports that some routes cannot be statically classified by this Vinext version. This is a framework analysis limitation, not a failed build. No static-generation claim is made for those routes.

### Browser checks

Performed in the connected Chrome preview against the actual application:

- Desktop homepage, menu, contact and gallery rendered.
- Fonts, official logo and regional images loaded.
- Home, menu, explore, visit and gallery were checked in responsive frames at 320, 390, 768 and 1024 pixels. No horizontal document overflow was observed. Frames had normal browser scrollbars, so usable document widths were approximately 15 pixels narrower.
- Mobile navigation opened, closed with Escape and navigated to the gallery.
- FAQ disclosure expanded and exposed its answer.
- Unknown phone/WhatsApp buttons and a falsely labelled exact-direction action were absent.
- Homepage and menu metadata were inspected. Homepage JSON-LD parsed successfully as Restaurant and WebSite entities, with only the locality-level address and without invented contact details, opening hours or ratings.
- `/robots.txt` rendered `Allow: /` and `Disallow: /api/`.
- `/sitemap.xml` rendered valid empty `urlset` content for the noindex preview.
- `/api/places-photos` rendered `{"status":"unconfigured","photos":[]}`.

These are responsive layout and interaction checks, not physical iPhone/Android device certification. The development browser logged one hydration warning specifically caused by an injected browser-extension HTML style (`--oai-browser-agent-cursor-opacity`), alongside an extension metadata error. No corresponding product markup mismatch was identified. Production runtime findings, where available, are recorded separately in `HTTP_VALIDATION.md`.

## Performance foundations and measured file sizes

Implemented: self-hosted fonts with swap loading, font preloads, WebP photography, explicit image dimensions, lazy loading below the fold, no heavy animation engine, reduced-motion support, split client components and no automatically loaded analytics/Maps embed.

Measured production file sizes (not a page-load benchmark):

| Asset | Bytes |
| --- | ---: |
| Exact supplied logo | 35,104 |
| Jawai travel image | 157,306 |
| Ranakpur travel image | 189,596 |
| Cormorant normal Latin font | 37,776 |
| Cormorant italic Latin font | 39,304 |
| Manrope Latin font | 24,436 |
| Compiled CSS | 47,414 (10,309 gzip) |
| Main generated client chunk | 196,797 (56,188 gzip) |
| Framework chunk | 190,152 (58,938 gzip) |

The approximate 958 KB total of all compiled JS/CSS/images/fonts covers the entire site, not the initial homepage transfer. Compressed estimates are local gzip measurements; actual negotiated transfer sizes depend on hosting.

Lighthouse and field-performance findings are recorded in `LIGHTHOUSE.md` if an audit can be completed. The external HYPD audit service requested account reauthentication; that request does not establish a completed audit. No Lighthouse score, LCP, INP or CLS result is inferred from asset sizes or a successful build. INP needs suitable real-user measurement; Lighthouse's laboratory TBT is not a substitute.

## Search and AI discovery foundations

Each route has an individual title, description and canonical URL. Open Graph/social metadata uses the actual brand asset. Important copy and navigation are present in HTML. Structured data uses Restaurant, WebSite and route breadcrumbs, with optional fields conditional on approved information. The FAQ answers currently cover only the verified locality and rename.

Robots allow the noindex directive to be read. Public indexing, the public sitemap, the final canonical domain, Search Console verification and Business Profile links must be activated as part of the approved public launch. The current private Site is not a customer-acquisition endpoint accessible to search engines.

The strategy emphasizes useful factual business content and accurate entity information. It does not guarantee rankings, rich results or recommendations by ChatGPT, Google, Gemini or other AI systems. See `SEARCH_STRATEGY.md` and `GOOGLE_BUSINESS_PROFILE.md`.

## Security and privacy boundaries

- No Places secret is included in client code or photo URLs.
- Photo requests cannot supply arbitrary URLs or alternative Place IDs.
- Upstream requests have timeouts and body-size limits; CDN hosts are restricted.
- Photo references are refreshed and are not permanently stored.
- Analytics remains off until configured and the visitor opts in.
- WhatsApp requests are composed locally; no personal enquiry database is created.
- Worker headers include nosniff, referrer policy, permissions policy, a deliberately limited CSP and HTTPS HSTS. API-specific stricter headers are preserved.
- GTM users must configure consent-template mapping; direct GA4 is the simpler optional setup.
- Add appropriate server/API quotas and edge rate limits before enabling a billable Places integration publicly.

## Owner handover

Read `OWNER_CHECKLIST.md` for missing inputs, `GOOGLE_PLACES.md` for photo activation, `DEPLOYMENT.md` for environment and publication steps, `GOOGLE_BUSINESS_PROFILE.md` for the rebrand/listing checklist, and `ASSET_CREDITS.md` for licences.

Public launch requires the confirmed Maps share link/pin, restaurant phone and WhatsApp, current opening hours, approved menu/prices/dietary information, original authorised restaurant photos and the final domain. Configure real analytics identifiers only when the owner chooses the intended account/property. Validate live integrations after configuration, then enable public access and indexing.
