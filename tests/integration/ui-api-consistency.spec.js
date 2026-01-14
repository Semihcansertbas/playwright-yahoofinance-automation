const { test, expect, request } = require('@playwright/test');

test('UI vs API Price Consistency', async ({ page }) => {
  const apiContext = await request.newContext();
  const response = await apiContext.get('https://query1.finance.yahoo.com/v7/finance/quote?symbols=AAPL');
  const apiPrice = response.ok() ? (await response.json()).quoteResponse.result[0].regularMarketPrice : null;

  await page.goto('https://finance.yahoo.com/quote/AAPL');
  const uiPriceText = await page.locator('fin-streamer[data-field="regularMarketPrice"]').textContent();
  const uiPrice = parseFloat(uiPriceText.replace(',', ''));

  // Allow small difference
  expect(Math.abs(uiPrice - apiPrice)).toBeLessThanOrEqual(1);
});
