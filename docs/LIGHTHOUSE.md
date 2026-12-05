# Lighthouse audit status

## Result: blocked by the execution environment

Checked on **5 December 2026**. A valid Lighthouse audit was **not completed**. There are no mobile or desktop Lighthouse scores, measured lab LCP/CLS/TBT values, or field INP results to report.

The official Lighthouse CLI version **13.7.0** was installed in an isolated temporary tooling directory outside the website project. No website dependencies were changed. The existing Chromium launcher could not start because its browser executable is absent:

```text
$ command -v chromium
/usr/bin/chromium

$ /usr/bin/chromium --version
/usr/bin/chromium: 153: exec: /usr/lib/chromium/chromium: not found
```

No alternative Chrome or Chromium executable was found in the existing system, application or browser-cache locations checked. A replacement browser was not installed, the Sites preview daemon was not changed, and no alternate browser-control path was used.

The production build was available for separate Miniflare HTTP checks, but these do not constitute a Lighthouse audit. The audit-specific runtime was not retained after the browser blocker was identified. The external audit connector also required reauthentication and was not used for this run.

## What remains to run

Run the official CLI on a machine with an existing working Chrome/Chromium installation against an accessible production build. Verify that it loads Kundan Bagh itself, rather than an authentication page. Keep the same build, content and configuration for both profiles.

Example commands after installing Lighthouse into an isolated tooling directory:

```bash
CHROME_PATH=/absolute/path/to/chrome node /absolute/path/to/tooling/node_modules/lighthouse/cli/index.js "$AUDIT_URL" --chrome-flags="--headless" --output=html --output=json --output-path=./lighthouse-mobile

CHROME_PATH=/absolute/path/to/chrome node /absolute/path/to/tooling/node_modules/lighthouse/cli/index.js "$AUDIT_URL" --preset=desktop --chrome-flags="--headless" --output=html --output=json --output-path=./lighthouse-desktop
```

`AUDIT_URL` must be the actual site URL or an already-running production test URL. These commands are handover instructions; they were not successfully executed in this environment.

Review and retain the generated HTML and JSON reports, including their Lighthouse version, test settings, browser version and run time. Address failed audits before making performance claims. Re-audit after the owner supplies the real restaurant photography and menu, because those assets can materially change loading performance.

## Interpretation and launch checks

- Report performance, accessibility, best practices and SEO scores separately for mobile and desktop.
- Lab LCP, CLS and TBT can help diagnose a page load. TBT is not INP and must not be renamed or represented as an INP measurement.
- A navigation audit cannot verify the requested field INP target. After launch, collect real-user measurements or eligible Chrome UX Report/Search Console data and assess the 75th percentile across mobile and desktop visits.
- Lighthouse scores are measurements under particular lab conditions, not guarantees of every visitor's experience or search ranking.
- Confirm real menu filtering, photo lightbox interactions and reservation enquiries in browser testing after the corresponding owner data and integrations are enabled.
- Keep the private preview's intentional indexing restrictions until the owner is ready to launch. An indexing failure on a private preview is expected; assess public search readiness again on the approved public domain.

## Official references

- [Chrome for Developers: Introduction to Lighthouse](https://developer.chrome.com/docs/lighthouse/overview)
- [Chrome for Developers: Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)
- [web.dev: Interaction to Next Paint](https://web.dev/articles/inp)
