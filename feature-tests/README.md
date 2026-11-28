# Feature tests

Run `npm run test:features`. It runs `feature-tests/run.mjs`, which:

1. builds the app (`vite build`, target node),
2. serves `dist/ssr/index.js` on `PORT` (default 4310) and runs the browser specs with Playwright
   (system Chrome at `/home/maxc/.local/bin/google-chrome`, no browser download),
3. stops the server and runs the two build-time specs, which rebuild `dist/` (node is built last),
4. writes `feature-tests/results.json` (`claimedLabel`, `status` pass/fail/n/a, `method` with a
   docs URL, `evidence` from the test).

Each feature has a page at `/feature-tests/<id>` (they use the bare `pages/_layouts/ft.tsx` layout)
and a spec at `feature-tests/<id>.spec.ts`:

| id | what the test checks |
| --- | --- |
| css-inlining | HTML has an inline `<style>` with `.ft-inline-box`; no stylesheet link contains it; the style applies |
| font-optimization | no fonts.googleapis/gstatic requests; Geist `@font-face` rules have `font-display: swap`; `<link rel=preload as=font>` resolves |
| image-pipeline | `srcset` has 320/640/960w, width/height set, offscreen image is `loading=lazy` and not fetched until scrolled; srcset URLs are avif/webp |
| caching | `Cache-Control: public, max-age=4, s-maxage=4`; a browser `fetch` within the TTL reuses the timestamp, after the TTL it changes |
| route-prefetching | hovering the `<Link prefetch="hover">` sends an `X-VoidPages` request for the target before the click |
| islands | the island counter works after hydration; the static component's marker is in none of the JS files loaded |
| render-modes | `/render-modes/ssr` timestamp changes per request; `/render-modes/client` (`ssr = false`) HTML lacks the component, the browser renders it |
| reactivity | clicking updates a `@preact/signals-react` signal's text while the render counter stays at 1 |
| bundle-analysis | `ANALYZE=1 vite build` writes `dist/stats.html` and `dist/stats.json` |
| third-party-scripts | `/ft-third-party.js` is a `defer` script in `<head>` and sets its global after parsing |
| multi-host-deployment | `VOID_TARGET=cloudflare`, `bun` and `node` builds produce `.cloudflare/output/v1/...` and `dist/ssr/index.js` |
| streaming-ssr | the shell (with the fast value) arrives well before the 2s `defer()` value, in the same response |
| early-hints | records whether any page gets a 103 or a `Link` header; the page's `Link: rel=preload` comes from a hand-written `routing.headers` rule |

Build-time state left behind: `dist/` (node build) and `.cloudflare/` (both gitignored).
