/** docs/08 §3.4: theme. */
import { expect, test } from '@playwright/test';
import { header, ui } from './helpers';

test('T-T1 dark is the default even when the OS prefers light', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'light' });
  const page = await context.newPage();
  await page.goto('/en/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(5, 7, 13)');
  await context.close();
});

test('T-T2 toggle switches to light and survives a reload', async ({ page }) => {
  await page.goto('/en/');
  const toggle = header(page).getByRole('button', { name: ui.en['theme.label'] });
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(245, 246, 250)');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(header(page).getByRole('button', { name: ui.en['theme.label'] })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});
