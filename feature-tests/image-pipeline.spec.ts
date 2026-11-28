import { expect, test } from '@playwright/test'
import { evidence } from './helpers'

test('image-pipeline: srcset widths, dimensions, lazy offscreen image, avif/webp output', async ({ page, request }) => {
  const imageRequests: string[] = []
  page.on('request', (r) => {
    if (r.resourceType() === 'image') imageRequests.push(new URL(r.url()).pathname)
  })
  await page.goto('/feature-tests/image-pipeline')
  await page.waitForLoadState('networkidle')

  const hero = page.getByTestId('hero')
  const offscreen = page.getByTestId('offscreen')
  const srcset = (await hero.getAttribute('srcset'))!
  const widths = srcset.split(',').map((s) => s.trim().split(/\s+/)[1])
  expect(new Set(widths).size).toBeGreaterThanOrEqual(2)
  expect(await hero.getAttribute('width')).toBe('320')
  expect(await hero.getAttribute('height')).toBe('480')
  expect(await offscreen.getAttribute('loading')).toBe('lazy')

  // The offscreen <picture> uses sizes="960px", so it would pick the 960w file; it must not be fetched yet.
  const avif960 = (await page.locator('source[type="image/avif"]').first().getAttribute('srcset'))!
    .split(',')
    .map((s) => s.trim().split(/\s+/))
    .find(([, w]) => w === '960w')![0]
  expect(imageRequests, 'lazy image should not load before scrolling').not.toContain(avif960)

  const avifSrcset = (await page.locator('source[type="image/avif"]').first().getAttribute('srcset'))!
  const types: string[] = []
  for (const url of [srcset.split(',')[0].trim().split(/\s+/)[0], avifSrcset.split(',')[0].trim().split(/\s+/)[0]]) {
    const ct = (await request.get(url)).headers()['content-type']
    expect(ct).toMatch(/image\/(avif|webp)/)
    types.push(ct)
  }

  await offscreen.scrollIntoViewIfNeeded()
  await expect.poll(() => imageRequests.includes(avif960)).toBe(true)
  const picked = await hero.evaluate((img: HTMLImageElement) => new URL(img.currentSrc).pathname)
  evidence(`srcset widths ${widths.join('/')}, 320x480, offscreen loading=lazy (${avif960} fetched only after scrolling); content-types ${types.join(', ')}; browser picked ${picked}`)
})
