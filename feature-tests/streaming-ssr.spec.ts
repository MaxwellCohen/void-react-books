import http from 'node:http'
import { expect, test } from '@playwright/test'
import { BASE, evidence } from './helpers'

test('streaming-ssr: shell arrives before the 2s defer() value, in the same response', async ({ page }) => {
  const start = Date.now()
  const marks: Record<string, number> = {}
  let body = ''
  await new Promise<void>((resolve, reject) => {
    http
      .get(`${BASE}/feature-tests/streaming-ssr`, (res) => {
        res.setEncoding('utf8')
        res.on('data', (chunk: string) => {
          const t = Date.now() - start
          marks.first ??= t
          body += chunk
          if (body.includes('FAST_VALUE')) marks.fast ??= t
          if (/SLOW_VALUE_\d+/.test(body)) marks.slow ??= t
        })
        res.on('end', () => {
          marks.end = Date.now() - start
          resolve()
        })
      })
      .on('error', reject)
  })
  expect(marks.fast).toBeLessThan(1000)
  expect(marks.slow).toBeGreaterThanOrEqual(1900)
  expect(marks.fast).toBeLessThan(marks.slow)

  await page.goto('/feature-tests/streaming-ssr')
  await expect(page.getByTestId('fast')).toHaveText('FAST_VALUE')
  await expect(page.getByTestId('slow')).toHaveText(/SLOW_VALUE_\d+/, { timeout: 10_000 })
  const clientRendered = body.includes('VOID_DEFERRED_SHELL')
  evidence(`first bytes ${marks.first}ms (shell + FAST_VALUE + Suspense fallback at ${marks.fast}ms), slow value at ${marks.slow}ms in the same response (end ${marks.end}ms); React boundary ${clientRendered ? 'aborted with VOID_DEFERRED_SHELL and filled on the client' : 'streamed on the server'}`)
})
