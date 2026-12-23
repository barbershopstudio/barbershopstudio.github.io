import { test, expect } from '@playwright/test';

test.describe('a browser set to English', () => {
  test.use({ locale: 'en-US' });

  test('sees Spanish until EN is pressed', async ({ page }) => {
    await page.goto('/');
    // The buttons only work once i18n.js has run.
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-CR');
    await expect(page.locator('#features-heading')).toContainText('barbería');
    await page.getByRole('button', { name: 'EN' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

for (const path of ['/no-existe', '/carpeta/no-existe']) {
  test(`${path} is a real, styled 404 that links home`, async ({ page }) => {
    const failed = [];
    page.on('response', response => {
      if (response.status() >= 400) failed.push(new URL(response.url()));
    });
    const response = await page.goto(path);
    expect(response.status()).toBe(404);
    expect(failed.map(url => url.pathname)).toEqual([path]);
    await page.getByRole('link', { name: 'Volver al inicio' }).click();
    await expect(page.locator('#features-heading')).toBeVisible();
  });
}

for (const colorScheme of ['light', 'dark']) {
  test(`contact links are readable in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    const ratios = await page.evaluate(() => {
      const context = document
        .createElement('canvas')
        .getContext('2d', { willReadFrequently: true });
      const luminance = color => {
        context.fillStyle = color;
        context.fillRect(0, 0, 1, 1);
        const [r, g, b] = [...context.getImageData(0, 0, 1, 1).data].map(v => {
          const c = v / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return [...document.querySelectorAll('.contact-card__value')].map(el => {
        const pair = [
          luminance(getComputedStyle(el).color),
          luminance(getComputedStyle(el.closest('.card')).backgroundColor),
        ].sort((a, b) => b - a);
        return (pair[0] + 0.05) / (pair[1] + 0.05);
      });
    });
    expect(ratios).toHaveLength(3);
    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
}

test('every page can be reached from the menu and fits a phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const menu = page.getByRole('navigation', { name: 'Principal' });
  const paths = await menu
    .getByRole('link')
    .evaluateAll(links => links.map(link => link.getAttribute('href')));
  const inner = paths.filter(path => path.startsWith('/') && path !== '/');
  expect(inner.length).toBeGreaterThanOrEqual(4);
  for (const path of ['/', ...inner]) {
    const response = await page.goto(path);
    expect(response.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
