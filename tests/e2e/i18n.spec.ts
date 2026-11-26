/** docs/08 §3.1: internationalisation and URLs. */
import { expect, test } from '@playwright/test';
import { header, langs, pages, ui } from './helpers';

for (const lang of langs) {
  test(`T-I1 [${lang}] html lang and translated navigation`, async ({ page }) => {
    await page.goto(pages.home(lang));
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    const nav = page.getByRole('navigation', { name: ui[lang]['nav.label'] });
    await expect(nav.getByRole('link', { name: ui[lang]['nav.about'] })).toBeVisible();
    await expect(nav.getByRole('link', { name: ui[lang]['nav.projects'] })).toBeVisible();
  });

  test(`T-I2 [${lang}] canonical and hreflang alternates`, async ({ page }) => {
    for (const kind of ['home', 'caseStudy'] as const) {
      const path = pages[kind](lang);
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new RegExp(`${path}$`),
      );
      for (const code of langs) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${code}"]`)).toHaveAttribute(
          'href',
          new RegExp(`${pages[kind](code)}$`),
        );
      }
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
        'href',
        new RegExp(`${pages[kind]('en')}$`),
      );
    }
  });
}

test('T-I3 language switch keeps the current section', async ({ page }) => {
  await page.goto('/en/');
  await page.locator('#skills').scrollIntoViewIfNeeded();
  const switchLink = header(page).locator('[data-lang-link]');
  await expect(switchLink).toHaveAttribute('href', /\/de\/#skills$/);
  await switchLink.click();
  await expect(page).toHaveURL(/\/de\/#skills$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
});

test('T-I4 case-study switch leads to the same project', async ({ page }) => {
  await page.goto(pages.caseStudy('en'));
  await header(page).locator('[data-lang-link]').click();
  await expect(page).toHaveURL(new RegExp(`${pages.caseStudy('de')}$`));
  await header(page).locator('[data-lang-link]').click();
  await expect(page).toHaveURL(new RegExp(`${pages.caseStudy('en')}$`));
});

test('T-I5 root sends German browsers to /de/ and others to /en/', async ({ browser }) => {
  for (const [locale, expected] of [
    ['de-DE', '/de/'],
    ['en-US', '/en/'],
    ['fr-FR', '/en/'],
  ] as const) {
    const context = await browser.newContext({ locale });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(new RegExp(`${expected}$`));
    await context.close();
  }
});

test('T-I6 explicit /en/ is never redirected for a German browser', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'de-DE' });
  const page = await context.newPage();
  await page.goto('/en/');
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/\/en\/$/);
  await context.close();
});

test('T-I7 unknown URLs show the bilingual 404', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: ui.en['404.title'] })).toBeVisible();
  await expect(page.getByRole('heading', { name: ui.de['404.title'] })).toBeVisible();
  await expect(page.locator('a[href="/en/"]')).toBeVisible();
  await expect(page.locator('a[href="/de/"]')).toBeVisible();
});
