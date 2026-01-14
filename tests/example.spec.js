const { test, expect } = require('@playwright/test');

test('homepage has title', async ({ page }) => {
  await page.goto('https://finance.yahoo.com');
  await expect(page).toHaveTitle(/Yahoo Finance/);
});
