const { test, expect, request } = require('@playwright/test');

test.describe('API Performance Tests', () => {
  test('Measure response time for AAPL quote API', async () => {
    const apiContext = await request.newContext();
    const start = Date.now();
    const response = await apiContext.get('https://query1.finance.yahoo.com/v7/finance/quote?symbols=AAPL');
    const duration = Date.now() - start;

    expect(response.ok()).toBeTruthy();
    console.log(`API response time: ${duration} ms`);

    // Example threshold: 1 second
    expect(duration).toBeLessThan(1000);
  });
});

