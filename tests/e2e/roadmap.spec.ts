import { expect, test } from '@playwright/test';

test('keyboard controls filter the roadmap and announce no results', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('6 skills');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('searchbox', { name: 'Search skills' })).toBeFocused();
  await page.keyboard.type('Typescript');
  await expect(page.getByRole('heading', { name: 'Strict types & schemas' })).toBeVisible();
  await expect(page.getByRole('status')).toHaveText('1 skill');
  await page.keyboard.press('Tab');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Delivery' })).toBeChecked();
  await expect(page.getByRole('status')).toHaveText('No matching skills.');
  await expect(page.getByRole('list', { name: 'Skills' }).getByRole('listitem')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Stack Overflow Developer Survey 2026' })).toBeVisible();
});
