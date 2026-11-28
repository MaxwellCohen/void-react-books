import { expect, test } from '@playwright/test'
import { evidence } from './helpers'

test('render-modes: SSR per request on one route, client-only (ssr = false) on another', async ({ page, request }) => {
  const stamp = (html: string) => html.match(/data-testid="at">([^<]+)</)?.[1]
  const s1 = await (await request.get('/feature-tests/render-modes/ssr')).text()
  await new Promise((r) => setTimeout(r, 20))
  const s2 = await (await request.get('/feature-tests/render-modes/ssr')).text()
  expect(stamp(s1)).toBeTruthy()
  expect(stamp(s1)).not.toBe(stamp(s2))

  const clientHtml = await (await request.get('/feature-tests/render-modes/client')).text()
  expect(clientHtml).not.toContain('CLIENT_ONLY_MARKER')
  await page.goto('/feature-tests/render-modes/client')
  await expect(page.getByTestId('client-marker')).toHaveText('CLIENT_ONLY_MARKER')
  await expect(page.getByTestId('at')).not.toBeEmpty()
  evidence(`SSR timestamps ${stamp(s1)} != ${stamp(s2)}; ssr=false HTML has no component markup, browser rendered it with loader data. Prerender not tested: on target node, edge prerender is not served`)
})
