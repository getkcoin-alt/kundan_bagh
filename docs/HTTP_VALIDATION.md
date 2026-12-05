# HTTP and SEO verification record

Date: **5 December 2026**. Production-artifact checks began at **13:39:51 UTC / 17:39:51 Dubai time**.

## Result

**The built production Worker passed the bounded HTTP/SEO checks below.** Tests used the installed Miniflare 4.20260515.0 runtime's `dispatchFetch` API against `dist/server/index.js`, its 79 generated ES modules and the actual `dist/client` assets. The final production build completed before these checks.

This verifies the local production artifact. It does not establish external deployment, certificate validation, Google API access or analytics configuration. No Lighthouse score or field Core Web Vitals result is claimed here.

## Production page responses: passed

All eight routes returned **HTTP 200**, with `text/html; charset=utf-8`:

| Route | Observed title |
| --- | --- |
| `/` | Kundan Bagh &#124; The Dining Courtyard, Falna |
| `/menu` | Our Menu &#124; Kundan Bagh, Falna |
| `/gallery` | Gallery &#124; Kundan Bagh — The Dining Courtyard |
| `/explore` | Explore Jawai & Ranakpur &#124; Kundan Bagh, Falna |
| `/visit` | Find Us in Falna &#124; Kundan Bagh — The Dining Courtyard |
| `/privacy` | Privacy &#124; Kundan Bagh, Falna |
| `/terms` | Website Terms &#124; Kundan Bagh, Falna |
| `/credits` | Photography & Font Credits &#124; Kundan Bagh |

Each rendered page contained exactly **one title, one meta description, one canonical URL, one h1 and one main landmark**. Titles, descriptions and canonicals were unique across all eight routes. Canonicals use the configured Site origin and corresponding page path; the homepage is normalized without a trailing slash.

Every page emitted **`noindex, nofollow`**, as intended for the review deployment. Change this deliberately for an approved public launch.

## Structured data and factual boundaries: passed

All rendered JSON-LD blocks parsed successfully. The homepage contains a JSON array with **Restaurant** and **WebSite** entities. Other tested pages contain **BreadcrumbList** data.

The homepage Restaurant entity contained only context, type, ID, name, former name, description, URL, logo and the city/region/country address. Rendered JSON-LD contained no invented telephone, opening-hours specification, aggregate rating, review count, rating value, price range, coordinates, street address or MenuItem records. No `tel:` or `wa.me` link appeared on any tested page while contact fields remain unconfigured.

This validates syntax and the factual boundary, not complete Google LocalBusiness rich-result eligibility. Precise address and other owner details remain outstanding.

## Supporting routes and negative cases: passed

| Request | Status | Observed result |
| --- | --- | --- |
| `/robots.txt` | 200 | `User-Agent: *`, `Allow: /`, `Disallow: /api/`; no sitemap advertised while indexing is disabled |
| `/sitemap.xml` | 200 | Well-formed XML; sitemap `urlset` with zero entries |
| `/api/places-photos` | 200 | `{"status":"unconfigured","photos":[]}` |
| `/api/places-photo` without valid parameters | 400 | Empty body; no provider error details |
| `/api/places-photos` with a cross-origin request | 403 | `{"status":"unavailable","photos":[]}` |
| An intentionally nonexistent page | 404 | HTML not-found response |

Both tested Places endpoints returned `Cache-Control: private, no-store, max-age=0`. The sitemap was parsed with Python's standard XML parser and confirmed to have the sitemap namespace and zero entries. No successful live photo request was attempted without approved credentials and a restaurant Place ID.

## First-party links and assets: passed

The bounded crawl collected `href` and `src` references from the rendered pages and resolved **33 unique first-party URLs** against the production artifact. No failures were found. All **32 checked fragment references** resolved to existing IDs on their corresponding pages.

This covers directly referenced pages, scripts, stylesheets, images and font/licence assets. It did not recursively inspect JavaScript imports or fetch third-party sites. The temporary responsive-QA route was excluded and is not production content.

## Response security headers: passed

All eight HTML responses contained:

```text
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: base-uri 'self'; object-src 'none'
Strict-Transport-Security: max-age=31536000
```

The HSTS check used an HTTPS request URL supplied to the local runtime; it does not validate an external TLS certificate. The CSP is a limited baseline, not a comprehensive restrictive policy or security-audit claim.

## Official logo integrity: passed

The uploaded `image.webp`, `public/images/kundan-bagh-logo.webp` and logo bytes served by the production artifact all have the same SHA-256:

```text
3e77dec1c4563056c7aa5cf04166d886b53fa6c1159ec275da8ab2011ef0f45c
```

The served logo returned HTTP 200, `image/webp`, and **35,104 bytes**. The official asset is byte-for-byte unchanged. Rendering proportions were a separate browser concern.

## Environment template: reviewed

`.env.example` uses the intended Site origin, defaults `NEXT_PUBLIC_ALLOW_INDEXING` to false, and leaves optional GA4, GTM, Search Console, Places key and Place ID values empty. The API key name is server-only. This check covers the template, not the final hosting environment.

## Managed-browser observations reported by the owning agent

These observations came from the owning agent's separate managed-browser inspection and were not independently reproduced by this HTTP verifier:

- Home, Menu, Visit and Gallery rendered; the FAQ expanded; checked images loaded.
- No unverified telephone/WhatsApp links or pin-accurate “Get directions” CTA appeared.
- No horizontal overflow was observed at actual iframe widths of 320, 390, 768 and 1024 pixels.
- Menu metadata had the intended canonical and noindex; one h1 was observed.
- Browser inspection confirmed the robots content, empty XML sitemap, unconfigured Places-gallery JSON and parsed homepage Restaurant/WebSite JSON-LD.
- A hydration warning was traced to a browser extension injecting the HTML style property `--oai-browser-agent-cursor-opacity`; no product-origin cause was observed in that inspection.

## Test method and historical preview limitation

Executor requests to the managed preview's advertised localhost ports 4173 and 3000 initially failed with connection refused because that preview runs in a separate environment. No preview daemon or network settings were changed.

HTTP verification was subsequently completed by loading the **production artifact** into the installed Miniflare API. Its supported configuration used an explicit module list, the build's compatibility date/flags, an `ASSETS` binding and `routerConfig.has_user_worker=true`. Automatic module scanning could not resolve dynamic imports; explicitly listing generated modules addressed that test-harness issue. No product code was changed for these checks. The temporary runtime was stopped after verification; no extra preview service remains running.

## Remaining checks

- Verify final hosting deployment status and audience separately.
- After owner approval, check the final domain, public indexing settings and Search Console configuration.
- Test live Google Places photo success, attribution and quotas with genuine restricted credentials and a verified Place ID.
- Test actual phone/WhatsApp targets, approved menu data, owner photographs and analytics with real configuration.
- Record Lighthouse/browser-tool limitations separately; this report contains no fabricated performance score.
