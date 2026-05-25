import { expect, test } from '@playwright/test';

test('navigate to EPAM client work from Services and verify Client Work is visible', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  await page.getByRole('link', { name: 'Services' }).nth(1).click();
  await expect(page).toHaveURL(/\/services$/);

  await page.getByRole('link', { name: /view all case studies|explore our client work/i }).click();
  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(page.getByText('Client Work').first()).toBeVisible();
});