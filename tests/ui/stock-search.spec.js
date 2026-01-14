const { test, expect } = require('@playwright/test');

test.describe('Yahoo Finance UI Tests', () => {
  test('Search for AAPL stock and check title', async ({ page }) => {
    await page.goto('https://finance.yahoo.com');
    const searchInput = page.locator('input[id="yfin-usr-qry"]');
    await searchInput.fill('AAPL');
    await searchInput.press('Enter');

    // Wait for quote header
    const quoteHeader = page.locator('h1[data-reactid]');
    await expect(quoteHeader).toContainText('AAPL');
  });
});
