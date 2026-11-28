import { expect, test } from '@playwright/test'
import { evidence, waitForHydrated } from './helpers'

test('reactivity: signal bound as JSX text updates without re-rendering the component', async ({ page }) => {
  await page.goto('/feature-tests/reactivity')
  const inc = page.getByTestId('inc')
  await waitForHydrated(inc)
  await expect(page.getByTestId('renders')).toHaveText('1')
  for (let i = 0; i < 3; i++) await inc.click()
  await expect(page.getByTestId('count')).toHaveText('3')
  await page.waitForTimeout(200)
  await expect(page.getByTestId('renders')).toHaveText('1')
  evidence('3 clicks: bound text 0 -> 3, component render counter stayed at 1 (@preact/signals-react signal as JSX child)')
})
