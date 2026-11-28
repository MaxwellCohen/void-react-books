import { expect, test } from '@playwright/test'
import { evidence } from './helpers'

test('font-optimization: self-hosted Geist with font-display and a font preload', async ({ page, request }) => {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await page.goto('/feature-tests/font-optimization')
  await page.evaluate(() => document.fonts.ready)

  const google = requests.filter((u) => /fonts\.(googleapis|gstatic)\.com/.test(u))
  expect(google).toEqual([])

  const preload = await page.locator('head link[rel="preload"][as="font"]').getAttribute('href')
  expect(preload).toMatch(/\.woff2$/)
  const fontRes = await request.get(preload!)
  expect(fontRes.status()).toBe(200)

  const faces = await page.evaluate(() => {
    const out: string[] = []
    for (const sheet of [...document.styleSheets]) {
      for (const rule of [...sheet.cssRules]) if (rule instanceof CSSFontFaceRule) out.push(rule.cssText)
    }
    return out
  })
  const geist = faces.filter((f) => f.includes('Geist Variable'))
  expect(geist.length).toBeGreaterThan(0)
  expect(geist.every((f) => /font-display:\s*swap/.test(f))).toBe(true)

  const loaded = await page.evaluate(() => document.fonts.check("16px 'Geist Variable'"))
  expect(loaded).toBe(true)
  const fontRequests = requests.filter((u) => u.includes('.woff2'))
  evidence(`0 Google requests; ${geist.length} @font-face rules with font-display: swap; preload ${preload} (200); fonts fetched: ${fontRequests.map((u) => new URL(u).pathname).join(', ')}`)
})
