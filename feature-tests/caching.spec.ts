import { expect, test } from '@playwright/test'
import { evidence } from './helpers'

test('caching: routing.headers Cache-Control and verified browser reuse within the TTL', async ({ page, request }) => {
  const a = await request.get('/feature-tests/caching')
  const cc = a.headers()['cache-control']
  expect(cc).toBe('public, max-age=4, s-maxage=4')
  const stamp = (html: string) => html.match(/data-testid="at">([^<]+)</)![1]
  // The node server itself does not cache: each direct request renders again.
  const b = await request.get('/feature-tests/caching')
  const serverFresh = stamp(await a.text()) !== stamp(await b.text())

  await page.goto('/feature-tests/caching')
  const read = () => page.evaluate(async () => (await (await fetch('/feature-tests/caching')).text()).match(/data-testid="at">([^<]+)</)![1])
  const first = await read()
  const second = await read()
  expect(second).toBe(first)
  await page.waitForTimeout(4500)
  const third = await read()
  expect(third).not.toBe(first)
  evidence(`Cache-Control "${cc}"; browser fetch within TTL reused ${first}; after TTL got ${third}; node server re-renders each uncached request: ${serverFresh}`)
})
