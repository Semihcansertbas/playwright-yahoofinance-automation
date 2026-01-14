const { test, expect, request } = require('@playwright/test');

test.describe('Yahoo Finance API Tests', () => {
  test('Fetch AAPL quote and validate fields', async () => {
    const apiContext = await request.newContext();
    const response = await apiContext.get('https://query1.finance.yahoo.com/v7/finance/quote?symbols=AAPL');

    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.quoteResponse.result[0].symbol).toBe('AAPL');
    expect(data.quoteResponse.result[0].regularMarketPrice).toBeDefined();
  });
});
