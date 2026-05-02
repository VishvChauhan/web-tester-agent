import { test, expect } from '@playwright/test';

test('EPAM Services to Client Work navigation', async ({ page }) => {
  await page.goto('https://www.epam.com/');
  await expect(page).toHaveTitle(/EPAM \| Software Engineering & Product Development Services/);

  await page.getByRole('link', { name: 'Services' }).nth(1).click();
  await expect(page).toHaveURL('https://www.epam.com/services');
  await expect(page.getByRole('heading', { name: 'Services' })).toBeVisible();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
  await expect(page).toHaveURL('https://www.epam.com/services/client-work');
  await expect(page.getByText('Client Work').first()).toBeVisible();
});
