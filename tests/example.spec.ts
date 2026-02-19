import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('has title', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page).toHaveTitle(/.*Playwright.*/);
  });

  test('get started link', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page.locator('text=Get started')).toBeVisible();
  });
});
