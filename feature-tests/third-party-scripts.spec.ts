import { expect, test } from '@playwright/test'
import { evidence } from './helpers'

test('third-party-scripts: stand-in script is deferred from head() and runs after parsing', async ({ page, request }) => {
  const html = await (await request.get('/feature-tests/third-party-scripts')).text()
  const tag = html.match(/<script[^>]*src="\/ft-third-party\.js"[^>]*>/)?.[0]
  expect(tag).toBeTruthy()
  expect(tag).toMatch(/\sdefer(=|\s|>)/)
  const inHead = html.indexOf(tag!) < html.indexOf('</head>')

  await page.goto('/feature-tests/third-party-scripts')
  await expect(page.getByTestId('first-render')).toBeVisible()
  const loaded = await page.waitForFunction(() => (window as unknown as { __thirdPartyLoaded?: { readyState: string } }).__thirdPartyLoaded)
  const info = (await loaded.jsonValue()) as { readyState: string }
  // A deferred script runs after the document is parsed ("interactive"), never while it is "loading".
  expect(info.readyState).not.toBe('loading')
  evidence(`${tag} (in head: ${inHead}); global set with document.readyState="${info.readyState}", so it did not block parsing`)
})
