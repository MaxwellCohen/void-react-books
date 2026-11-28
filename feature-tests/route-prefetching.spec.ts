import { expect, test } from '@playwright/test'
import { evidence, waitForHydrated } from './helpers'

test('route-prefetching: <Link prefetch="hover"> fetches the target page data before the click', async ({ page }) => {
  const log: { t: number; url: string; voidPages: boolean }[] = []
  page.on('request', (r) => {
    const url = new URL(r.url())
    if (url.pathname === '/feature-tests/prefetch-target') log.push({ t: Date.now(), url: url.pathname, voidPages: !!r.headers()['x-voidpages'] })
  })
  await page.goto('/feature-tests/route-prefetching')
  const link = page.getByTestId('link')
  await waitForHydrated(link)
  await page.waitForLoadState('networkidle')
  expect(log).toEqual([])

  await link.hover()
  await expect.poll(() => log.length).toBeGreaterThan(0)
  const beforeClick = log.length
  const prefetch = log[0]
  await page.waitForTimeout(300)
  const clickAt = Date.now()
  await link.click()
  await expect(page.getByTestId('target')).toBeVisible()
  expect(page.url()).toContain('/feature-tests/prefetch-target')
  expect(prefetch.t).toBeLessThan(clickAt)
  evidence(`hover sent ${beforeClick} request(s) to ${prefetch.url} (X-VoidPages: ${prefetch.voidPages}) ${clickAt - prefetch.t}ms before the click; ${log.length - beforeClick} more after click; client nav ok`)
})
