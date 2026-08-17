import { test, expect } from '@playwright/test'

test.describe('Frontend', () => {
  test('can go on homepage', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()
  })

  test('can navigate to work page', async ({ page }) => {
    await page.goto('http://localhost:3000')

    await page.getByRole('link', { name: 'Work' }).click()
    await expect(page).toHaveURL(/\/work$/)
    await expect(page.getByRole('heading', { name: 'Selected Works' })).toBeVisible()
  })
})
