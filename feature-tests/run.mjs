// Build the app, serve the production build on PORT, run the browser specs, stop the server,
// run the build-time specs (they rebuild dist/), then write feature-tests/results.json.
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = process.env.PORT || '4310'
const DOCS = 'https://void.cloud'
const FEATURES = {
  'css-inlining': ['manual', `Vite '?inline' CSS import rendered as React 19 <style href precedence>; Void has no CSS-inlining option and does not document ?inline (${DOCS}/reference/config)`],
  'font-optimization': ['third-party', `Fontsource @fontsource-variable/geist imported in the page + <link rel=preload as=font> from Void head() (${DOCS}/guide/pages-routing/head)`],
  'image-pipeline': ['third-party', `vite-imagetools ?w=320;640;960&format=avif|webp&as=srcset in <picture>, hand-set width/height/loading=lazy; Void has no image API (${DOCS}/reference/config)`],
  caching: ['first-party', `routing.headers Cache-Control public, max-age=4, s-maxage=4 (${DOCS}/guide/edge/headers); ISR revalidate is Cloudflare/Void-platform only (${DOCS}/guide/edge/revalidation)`],
  'route-prefetching': ['first-party', `@void/react <Link prefetch="hover"> (${DOCS}/guide/pages-routing/overview#prefetching)`],
  islands: ['first-party', `*.island.tsx page + import X from './_counter' with { island: 'load' } (${DOCS}/guide/pages-routing/islands)`],
  'render-modes': ['first-party', `default per-request SSR + export const ssr = false (client-only) (${DOCS}/guide/pages-routing/overview)`],
  reactivity: ['third-party', `@preact/signals-react signal passed as a JSX child; React has no fine-grained reactivity (${DOCS}/integrations/react)`],
  'bundle-analysis': ['third-party', `rollup-plugin-visualizer on the client environment when ANALYZE=1; Void documents no analyzer (${DOCS}/reference/cli)`],
  'third-party-scripts': ['manual', `head() script { src, defer } with a local stand-in; no Void script-loading strategy (${DOCS}/guide/pages-routing/head)`],
  'multi-host-deployment': ['first-party', `void.config target node | bun | cloudflare (${DOCS}/reference/config#target, ${DOCS}/integrations/nodejs-bun-deno)`],
  'streaming-ssr': ['first-party', `defer() in the .server.ts loader, read with use() inside <Suspense> (${DOCS}/guide/pages-routing/loaders#deferred-props)`],
  'early-hints': ['manual', `Void sends no 103 or Link headers; hand-written Link: rel=preload via routing.headers (${DOCS}/guide/edge/headers)`],
}
const BUILD_SPECS = ['bundle-analysis.spec.ts', 'multi-host-deployment.spec.ts']

function sh(cmd, args, env = {}) {
  const r = spawnSync(cmd, args, { cwd: ROOT, env: { ...process.env, ...env }, stdio: 'inherit' })
  return r.status ?? 1
}

async function waitFor(url, ms = 60_000) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try {
      if ((await fetch(url)).status < 500) return
    } catch {}
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error(`server not ready: ${url}`)
}

const playwright = (files, report) =>
  sh('node', ['node_modules/@playwright/test/cli.js', 'test', '-c', 'feature-tests/playwright.config.ts', ...files], { PORT, FT_REPORT: report })

for (const f of ['report-browser.json', 'report-build.json']) rmSync(join(ROOT, 'feature-tests', f), { force: true })
if (sh('node', ['node_modules/vite/bin/vite.js', 'build']) !== 0) throw new Error('build failed')

const browserSpecs = Object.keys(FEATURES).map((id) => `${id}.spec.ts`).filter((f) => !BUILD_SPECS.includes(f))
const server = spawn('node', ['scripts/start.mjs'], { cwd: ROOT, env: { ...process.env, PORT }, stdio: 'inherit' })
let exitCode = 0
try {
  await waitFor(`http://localhost:${PORT}/icon.svg`)
  exitCode |= playwright(browserSpecs, 'report-browser.json')
} finally {
  server.kill()
  await new Promise((r) => server.once('exit', r))
}
exitCode |= playwright(BUILD_SPECS, 'report-build.json')

const byFile = {}
const walk = (suite) => {
  for (const spec of suite.specs ?? []) byFile[spec.file] = spec
  for (const s of suite.suites ?? []) walk(s)
}
for (const f of ['report-browser.json', 'report-build.json']) {
  const p = join(ROOT, 'feature-tests', f)
  if (existsSync(p)) JSON.parse(readFileSync(p, 'utf8')).suites.forEach(walk)
}

const results = {}
for (const [id, [claimedLabel, method]] of Object.entries(FEATURES)) {
  const file = `${id}.spec.ts`
  const t = byFile[file]?.tests?.[0]
  const r = t?.results?.at(-1)
  const ev = r?.annotations?.find((a) => a.type === 'evidence')?.description ?? t?.annotations?.find((a) => a.type === 'evidence')?.description
  const err = r?.error?.message?.replace(/\x1b\[[0-9;]*m/g, '').split('\n').find((l) => l.trim())
  results[id] = {
    claimedLabel,
    status: r?.status === 'passed' ? 'pass' : r ? 'fail' : 'n/a',
    method,
    evidence: r?.status === 'passed' ? ev : (err ?? 'spec did not run'),
    test: `feature-tests/${file}`,
  }
}

const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: ROOT }).toString().trim()
const out = { framework: 'void-react', repo: 'void-react-books', commit, ranAt: new Date().toISOString(), results }
writeFileSync(join(ROOT, 'feature-tests/results.json'), `${JSON.stringify(out, null, 2)}\n`)
console.log(Object.entries(results).map(([k, v]) => `${k}: ${v.status}`).join('\n'))
process.exit(exitCode ? 1 : 0)
