import http from 'node:http'
import { expect, test } from '@playwright/test'
import { BASE, evidence } from './helpers'

function get(path: string) {
  return new Promise<{ informational: number[]; link?: string; status?: number }>((resolve, reject) => {
    const informational: number[] = []
    const req = http.get(`${BASE}${path}`, (res) => {
      res.resume()
      res.on('end', () => resolve({ informational, link: [res.headers.link].flat().join(', ') || undefined, status: res.statusCode }))
    })
    req.on('information', (info) => informational.push(info.statusCode))
    req.on('error', reject)
  })
}

test('early-hints: check for 103 responses and preload Link headers', async () => {
  const home = await get('/')
  const detail = await get('/5333265')
  const page = await get('/feature-tests/early-hints')
  const any103 = [home, detail, page].some((r) => r.informational.includes(103))
  // Void sends no 103 and no Link header on its own; the hand-written routing.headers rule is the only source.
  expect(page.link).toContain('rel=preload')
  evidence(`103 seen: ${any103}; Link on / = ${home.link ?? 'none'}, /5333265 = ${detail.link ?? 'none'}; /feature-tests/early-hints Link (manual routing.headers rule) = ${page.link}`)
})
