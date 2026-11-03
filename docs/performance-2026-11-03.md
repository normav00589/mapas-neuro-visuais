# Sales page performance, 2026-11-03

## Changes

- `npm run build` now also runs `scripts/prerender-sales-page.mjs`. It renders only the public homepage using the built server and saves `index.html` into Vercel's static output. It fails if the render fails, sets a visitor cookie, omits required content or loses the server fallback. The CAPI POST endpoint is not prerendered.
- The two map carousels attach image URLs only within 100px of the viewport. Their 475x672 intrinsic dimensions reserve the same final layout. Existing native lazy loading and offscreen animation pausing remain active.
- No copy, prices, CTA links, CSS design, fonts, hero image or tracking scripts were changed. All static page changes require a new build/deployment.

## Observations

Previously, distinct ad query strings returned CDN MISS responses. Ten map images also loaded near the first viewport through the browser's native lazy-loading distance, transferring about 780KB before scrolling. After deployment, fresh UTM probes returned CDN HIT and the static homepage. The API still rejected an invalid POST with HTTP 400 rather than serving HTML.

## Lab Measurements

Chrome mobile 390x844, DPR 2, cache disabled, 150ms simulated latency, 1.6Mbps download and 4x CPU slowdown. Three baseline runs and six post-deployment runs. Meta SDK downloads were retained; event POSTs were intercepted to avoid adding audit visits to marketing reports. These are lab observations, not real-user percentiles or a Lighthouse score.

| Metric | Before median | After median |
| --- | --- | --- |
| First contentful paint | 3136ms | 2572ms |
| Largest contentful paint | 4320ms | 3682ms |
| Initial resource transfer, excluding HTML | 1,344,777 bytes | 570,374 bytes |
| Navigation TTFB | 1088ms | 1084ms |
| Long-task blocking proxy | 454ms | 485ms |
| CLS | 0.000401 | 0.000392 |

Initial transfer fell about 58%. LCP improved about 15%, but remains a constraint in this simulated connection. Blocking time did not improve consistently; no INP improvement is claimed. Meta SDK/config and application JavaScript remain significant payloads. The measurements do not establish that all missing Meta landing-page views were caused by speed, or guarantee conversion improvements.

## Verification

- Mobile and desktop: identical main text, headings and section geometry. First-fold screenshot pixel comparison: zero changed channels at both sizes.
- All carousel images loaded after reaching their section; animations and the comparison slider remain functional.
- Basic-plan popup, original checkout links, UTMs, campaign_id and ad_id preserved.
- PageView and ViewContent each emitted once in intercepted browser checks; opening the Basic popup did not emit checkout or purchase events.
- Seven CAPI tests passed. No Purchase test events were submitted.
- Live comparison slider: mouse, touch and keyboard checks passed at 320px, 390px and desktop; no page errors.

Build/deploy commit: `320aa5c`. Production deployment: `dpl_EcM5QmPSWTgmDzr8wiF81ovAXuCj`.

Local evidence is in the workspace's `audit-20261103/` directory. Monitor outbound ad clicks versus landing-page views, checkout clicks and approved purchases over the next 24-48 hours, comparing the same campaign/device breakdown and reporting window.
