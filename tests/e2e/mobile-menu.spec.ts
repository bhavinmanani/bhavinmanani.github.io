/** docs/08 §3.3: mobile menu (runs in the `mobile` project only). */
import { expect, test } from '@playwright/test';
import { ui } from './helpers';

test.beforeEach(async ({ page }) => {
  await page.goto('/en/');
});

const menuButton = (page: import('@playwright/test').Page) => page.locator('[data-menu-button]');
const panel = (page: import('@playwright/test').Page) => page.locator('#mobile-nav');

test('T-M1 opens with correct state and label', async ({ page }) => {
  await expect(menuButton(page)).toHaveAccessibleName(ui.en['menu.open']);
  await expect(panel(page)).toBeHidden();
  await menuButton(page).click();
  await expect(panel(page)).toBeVisible();
  await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'true');
  await expect(menuButton(page)).toHaveAccessibleName(ui.en['menu.close']);
});

test('T-M2 Esc closes and returns focus to the button', async ({ page }) => {
  await menuButton(page).click();
  await expect(panel(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel(page)).toBeHidden();
  await expect(menuButton(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(menuButton(page)).toBeFocused();
});

test('T-M3 choosing a link closes the panel and scrolls to the section', async ({ page }) => {
  await menuButton(page).click();
  await panel(page).getByRole('link', { name: ui.en['nav.skills'] }).click();
  await expect(panel(page)).toBeHidden();
  await expect(page).toHaveURL(/#skills$/);
  await expect(page.locator('#skills h2')).toBeInViewport();
});

test('T-M4 tapping outside closes the panel', async ({ page }) => {
  await menuButton(page).click();
  await expect(panel(page)).toBeVisible();
  const viewport = page.viewportSize()!;
  await page.mouse.click(viewport.width / 2, viewport.height - 20);
  await expect(panel(page)).toBeHidden();
});
