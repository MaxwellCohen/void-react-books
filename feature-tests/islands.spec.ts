import { expect, test } from '@playwright/test'
import { evidence, waitForHydrated } from './helpers'

const MARKER = 'STATIC_MARKER_VOID_REACT_7f3a'

test('islands: static component stays server-only, the island hydrates and works', async ({ page }) => {
  const scripts: string[] = []
  page.on('response', async (r) => {
    if (r.request().resourceType() === 'script') scripts.push(r.url())
  })
  await page.goto('/feature-tests/islands')
  await expect(page.getByTestId('static')).toContainText(MARKER)
  const island = page.getByTestId('island')
  await waitForHydrated(island)
  await island.click()
  await island.click()
  await expect(island).toHaveText('Island clicks: 2')
  await page.waitForLoadState('networkidle')

  let shipped = 0
  for (const url of scripts) {
    const body = await (await page.request.get(url)).text()
    if (body.includes(MARKER)) shipped++
  }
  expect(scripts.length).toBeGreaterThan(0)
  expect(shipped).toBe(0)
  const pageData = await page.locator('#__VOID_PAGE_DATA__').count()
  evidence(`island clicked to 2 after hydration; marker in 0 of ${scripts.length} JS files (${scripts.map((u) => new URL(u).pathname.split('/').pop()).join(', ')}); page-data script present: ${pageData > 0}`)
})
