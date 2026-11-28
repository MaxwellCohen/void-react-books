import { existsSync, readFileSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { evidence, ROOT, run } from './helpers'

test('bundle-analysis: ANALYZE=1 build with rollup-plugin-visualizer writes a report', async () => {
  const html = join(ROOT, 'dist/stats.html')
  const json = join(ROOT, 'dist/stats.json')
  rmSync(html, { force: true })
  rmSync(json, { force: true })
  await run('node', ['node_modules/vite/bin/vite.js', 'build'], { ANALYZE: '1' })
  expect(existsSync(html)).toBe(true)
  expect(existsSync(json)).toBe(true)
  const data = JSON.parse(readFileSync(json, 'utf8'))
  const modules = Object.keys(data.nodeMetas ?? {}).length
  expect(modules).toBeGreaterThan(10)
  evidence(`dist/stats.html (${statSync(html).size} B) + dist/stats.json with ${modules} client modules`)
})
