import { existsSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { evidence, ROOT, run } from './helpers'

// Node is built last so dist/ is left as the default node build.
const TARGETS: { name: string; expect: string[] }[] = [
  { name: 'cloudflare', expect: ['.cloudflare/output/v1/config.json', '.cloudflare/output/v1/workers/default/bundle/index.js', '.cloudflare/output/v1/workers/default/assets'] },
  { name: 'bun', expect: ['dist/ssr/index.js', 'dist/client/assets'] },
  { name: 'node', expect: ['dist/ssr/index.js', 'dist/client/assets'] },
]

test('multi-host-deployment: target builds for cloudflare, bun and node', async () => {
  const seen: string[] = []
  for (const t of TARGETS) {
    rmSync(join(ROOT, 'dist'), { recursive: true, force: true })
    rmSync(join(ROOT, '.cloudflare'), { recursive: true, force: true })
    await run('node', ['node_modules/vite/bin/vite.js', 'build'], { VOID_TARGET: t.name })
    for (const p of t.expect) expect(existsSync(join(ROOT, p)), `${t.name}: ${p}`).toBe(true)
    if (t.name !== 'cloudflare') {
      const server = readFileSync(join(ROOT, 'dist/ssr/index.js'), 'utf8')
      seen.push(`${t.name} (dist/ssr/index.js ${t.name === 'bun' ? (/Bun\.serve/.test(server) ? 'uses Bun.serve' : 'no Bun.serve') : /@hono\/node-server|node:http/.test(server) ? 'uses @hono/node-server' : 'server'})`)
    } else seen.push('cloudflare (.cloudflare/output/v1/workers/default/bundle/index.js)')
  }
  evidence(`built ${seen.join(', ')}`)
})
