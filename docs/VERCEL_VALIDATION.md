# Vercel migration validation

Date: 5 December 2026 (Dubai).

## Hosting status

The native Next.js migration is implemented and locally verified. At this checkpoint, the Vercel connector requires account reauthentication. No Vercel project, deployment or live URL has been confirmed. The existing private ChatGPT Site remains the last confirmed hosted release.

## Implemented changes

- Added native `dev:vercel`, `build:vercel` and `start:vercel` scripts alongside the original Sites workflow.
- Added Vercel framework/build settings, native Next.js security headers, application-specific TypeScript configuration and upload exclusions.
- Preserved the API routes' stricter no-referrer and no-store policies.
- Set Node.js API runtimes and explicit 30/60-second duration limits.
- Limited buffered Google photo bodies to 4 MiB.
- Corrected same-origin validation for Next.js's internal request hostname, using the incoming request target and forwarded protocol. Cross-site browser requests remain rejected.
- Added focused regression coverage for the public-host request and response-size boundaries.

## Completed checks

| Check | Result |
| --- | --- |
| Native production build | Passed on Next.js 16.3.4 / Node.js 24.22.3 |
| Native application TypeScript validation | Passed during production build |
| ESLint | Passed with zero warnings |
| Automated integration-boundary tests | 10/10 passed |
| Eight main HTML pages | HTTP 200; one title, canonical, H1 and main landmark each |
| Structured data | All emitted JSON-LD parsed |
| Review indexing | noindex/nofollow preserved |
| First-party page/asset references | 27 checked successfully |
| Robots and sitemap | HTTP 200 |
| Unconfigured photo gallery | HTTP 200 with an empty, unconfigured response |
| Invalid photo request | HTTP 400 |
| Unknown page | HTTP 404 |
| Same-origin gallery request | HTTP 200 |
| Cross-site gallery request | HTTP 403 |
| Logo | Served bytes match the original upload |

These HTTP checks ran against a native Next.js production server started from the completed `.next` build. The test server was stopped afterwards. They do not establish a remote Vercel deployment, physical-device results, Lighthouse scores or a live Google Places connection.

## Remaining deployment steps

1. Complete the Vercel connector reconnection.
2. Identify the intended team and create or select the Kundan Bagh project.
3. Set the exact assigned canonical origin in `NEXT_PUBLIC_SITE_URL`; retain `NEXT_PUBLIC_ALLOW_INDEXING=false`.
4. Deploy the reviewed source with the native Next.js build and explicit Node major.
5. Verify the remote READY status, returned URL, pages, metadata, assets and API boundaries.

The local validation build uses the existing Site-origin fallback. It must not be mistaken for confirmation of the final Vercel canonical URL.
