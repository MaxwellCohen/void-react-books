import { expect, test } from '@playwright/test'
import { evidence } from './helpers'

test('css-inlining: route CSS is in an inline <style>, no stylesheet link carries it', async ({ page, request }) => {
  const html = await (await request.get('/feature-tests/css-inlining')).text()
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
  const inline = styles.find((s) => s.includes('.ft-inline-box'))
  expect(inline, 'inline <style> with .ft-inline-box').toBeTruthy()

  const links = [...html.matchAll(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g)].map((m) => m[1])
  for (const href of links) {
    const css = await (await request.get(href)).text()
    expect(css.includes('.ft-inline-box'), `${href} must not carry the route CSS`).toBe(false)
  }

  await page.goto('/feature-tests/css-inlining')
  const color = await page.getByTestId('box').evaluate((el) => getComputedStyle(el).borderTopColor)
  expect(color).toBe('rgb(37, 99, 235)')
  evidence(`inline <style data-href="ft-inline-css"> (${inline!.length} B) holds .ft-inline-box; ${links.length} stylesheet links, none with it; computed border ${color}`)
})
