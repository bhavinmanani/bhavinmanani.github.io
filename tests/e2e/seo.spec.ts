/** docs/08 §3.9: SEO metadata and integrity. */
import { expect, test } from '@playwright/test';
import { langs, pages, watchConsole } from './helpers';

const ALL = [...langs.map((l) => pages.home(l)), ...langs.map((l) => pages.caseStudy(l))];

test('T-S1 unique titles and descriptions', async ({ page }) => {
  const titles = new Set<string>();
  for (const path of ALL) {
    await page.goto(path);
    titles.add(await page.title());
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length ?? 0, path).toBeGreaterThan(50);
  }
  expect(titles.size).toBe(ALL.length);
});

test('T-S2 Open Graph image resolves', async ({ page, request }) => {
  for (const lang of langs) {
    await page.goto(pages.home(lang));
    const url = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(url).toMatch(new RegExp(`/og/${lang}\\.png$`));
    const response = await request.get(new URL(url!).pathname);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/png');
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
      'content',
      '1200',
    );
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
      'content',
      '630',
    );
  }
});

test('T-S3 sitemap and robots.txt', async ({ request }) => {
  expect((await request.get('/sitemap-index.xml')).status()).toBe(200);
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).toContain(
    'hreflang="de" href="https://bhavinmanani.github.io/de/projekte/portfolio/"',
  );
  expect(sitemap).toContain('hreflang="en" href="https://bhavinmanani.github.io/en/"');
  expect(sitemap).not.toContain('<loc>https://bhavinmanani.github.io/</loc>');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap: https://bhavinmanani.github.io/sitemap-index.xml');
});

test('T-S4 every internal link resolves', async ({ page, request }) => {
  const targets = new Set<string>();
  for (const path of ALL) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
    hrefs.forEach((href) => targets.add(href.split('#')[0]!));
  }
  for (const target of targets) {
    expect((await request.get(target)).status(), target).toBe(200);
  }
});

for (const path of ALL) {
  test(`T-S5 CSP present, no console errors: ${path}`, async ({ page }) => {
    const done = watchConsole(page);
    await page.goto(path);
    await expect(page.locator('meta[http-equiv="content-security-policy"]')).toHaveCount(1);
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(800);
    done();
  });
}
