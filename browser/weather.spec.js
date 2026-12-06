const { test, expect } = require('@playwright/test');
test('temperature selector requests and displays Fahrenheit', async ({ page }) => {
  await page.goto('/'); await page.getByLabel('City name').fill('New Delhi');
  await page.getByRole('button', { name: 'Search', exact: true }).click();
  await expect(page.locator('#temperature')).toHaveText('21°C');
  await page.getByLabel('Temperature unit').selectOption('fahrenheit');
  await expect(page.locator('#temperature')).toHaveText('70°F');
  await expect(page.locator('#forecast')).toContainText('°F');
  await expect(page.locator('#forecast')).not.toContainText('°C');
});
