import { test, expect } from '@playwright/test'

test('should have the correct heading on the home page', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('To get started, edit the page.tsx file.')
})
