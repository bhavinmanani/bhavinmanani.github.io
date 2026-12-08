/** docs/08 §3.7: responsiveness (Chromium). */
import { expect, test } from '@playwright/test';
import { langs, pages } from './helpers';

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

test.beforeEach(({ browserName }) => {
  test.skip(browserName !== 'chromium', 'Matrix tests run in Chromium');
});

for (const lang of langs) {
  for (const kind of ['home', 'caseStudy'] as const) {
    test(`T-R1 [${lang}] no horizontal overflow: ${kind}`, async ({ page }) => {
      await page.goto(pages[kind](lang));
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(100);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test(`T-R2 [${lang}] primary CTA in the first screen at 320x568`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto(pages.home(lang));
    const box = (await page.locator('.ctas a').first().boundingBox())!;
    expect(box.y + box.height).toBeLessThanOrEqual(568);
  });
}

test('T-R4 nav labels stay on one line at every width', async ({ page }) => {
  for (const lang of langs) {
    await page.goto(pages.home(lang));
    for (const width of WIDTHS.filter((w) => w >= 768)) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(100);
      const wrapped = await page
        .locator('[data-nav-list] a, .header-cta')
        .evaluateAll((els) =>
          els
            .filter((el) => el.getBoundingClientRect().height > 46)
            .map((el) => el.textContent?.trim()),
        );
      expect(wrapped, `${lang} @ ${width}px`).toEqual([]);
      const overflow = await page
        .locator('.site-header__inner')
        .evaluate((el) => el.scrollWidth - el.clientWidth);
      expect(overflow, `header overflow ${lang} @ ${width}px`).toBeLessThanOrEqual(0);
    }
  }
});

test('T-R3 touch targets are at least 44px tall at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of ['/en/', pages.caseStudy('en')]) {
    await page.goto(path);
    const small = await page
      .locator('.btn, button, .lang-switch a, .row-main, .repo, .text-link, .links a')
      .evaluateAll((els) =>
        els
          .filter((el) => (el as HTMLElement).offsetParent !== null)
          .map((el) => ({ el: el.className || el.tagName, h: el.getBoundingClientRect().height }))
          .filter(({ h }) => h < 43.5),
      );
    expect(small, path).toEqual([]);
  }
});
