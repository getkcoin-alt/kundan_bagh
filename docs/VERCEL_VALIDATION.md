# Vercel deployment and validation

Date: 5 December 2026 (Dubai).

## Confirmed hosting

- Website: https://kundan-bagh.vercel.app
- GitHub repository: https://github.com/getkcoin-alt/kundan_bagh
- Production branch: `main`; pushes automatically trigger Vercel deployments.
- Vercel project: `prj_iMlgbhBhdrXl1hTIPbU4C0Uy3c9z` (`kundan-bagh`).
- Team: `gitkcoin`.
- First verified production deployment: `dpl_GYPUU9d1YTzzAbafWioJ2JGfAbu1`.
- Verified application commit: `8f267ba04195fa3649af76044c22240add7e69c8`.
- Native deployment result: **READY**, with no alias error.
- Runtime: Next.js 16.3.4, Node.js 24.x.
- Build log: completed in 31 seconds, including package installation and native build.

This record identifies the first verified application release. Subsequent documentation-only commits can create later deployment IDs through the same Git integration; the production alias remains stable.

Vercel Authentication is enabled with `all_except_custom_domains`. The Vercel URLs currently require authorized access; authenticated HTTP checks below do not establish anonymous public access. Search indexing remains off through `NEXT_PUBLIC_ALLOW_INDEXING=false`.

## Implemented migration

- Preserved the original Sites workflow and added native Next.js development, build and start scripts.
- Added Vercel framework/build settings, native security headers, application TypeScript configuration and upload exclusions.
- Pinned Node.js 24.x in both the package/lockfile and Vercel project.
- Set the canonical production origin to https://kundan-bagh.vercel.app before building.
- Preserved API no-referrer and no-store policies.
- Set explicit Node.js runtimes and 30/60-second API duration limits.
- Limited buffered Google photograph responses to 4 MiB.
- Corrected same-origin validation for Next.js's internal request hostname and added regression coverage.

## Local checks completed

| Check | Result |
| --- | --- |
| Native production build and TypeScript | Passed on Next.js 16.3.4 / Node.js 24.22.3 |
| ESLint | Passed with zero warnings |
| Automated integration-boundary tests | 10/10 passed |
| Eight main HTML pages | HTTP 200 |
| First-party page/asset references | 27 checked successfully |
| Same-origin gallery request | HTTP 200 |
| Cross-site gallery request | HTTP 403 |
| Original Sites/Cloudflare build | Passed after the migration additions |

## Live Vercel checks completed

Checks used the authenticated Vercel integration against the production alias.

| Check | Result |
| --- | --- |
| Home, menu, gallery, explore, visit, privacy, terms and credits | All HTTP 200 |
| Page semantics | One title, canonical, H1 and main landmark on each page |
| Canonicals | Correct Vercel production origin on every page |
| Review indexing | noindex/nofollow on every page |
| Structured data | All emitted JSON-LD parsed successfully |
| Page security headers | nosniff and expected referrer policy present |
| Generated CSS and JavaScript | HTTP 200 with correct content types |
| Official logo | HTTP 200, image/webp, 35,104 bytes |
| Robots and sitemap | HTTP 200; valid empty review sitemap |
| Unconfigured Places gallery | HTTP 200, `{"status":"unconfigured","photos":[]}` |
| Invalid photo request | HTTP 400 |
| Unknown route | HTTP 404 |
| API response headers | no-referrer and no-store retained |
| Runtime error/fatal log scan | No matching logs found in the checked 15-minute release window |

All six binary assets uploaded to GitHub matched their local Git blob hashes, including the original logo. Source scanning found no populated credentials or generated build/runtime state among the 83 tracked files.

## Remaining business configuration

The website is deployed. Real Google Places photos still require a verified Place ID and server API key; restaurant phone, opening hours, menu, exact map pin and authorized venue photographs still require owner confirmation. No live Google integration, Lighthouse score or physical-device certification is claimed. Refer to the owner checklist before public indexing.
