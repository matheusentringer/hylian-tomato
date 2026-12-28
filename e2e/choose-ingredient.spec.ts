import { expect, test } from '@playwright/test';

test('choosing an ingredient shows its recipes', async ({ page, isMobile }) => {
  await page.goto('/');
  const apple = page.getByRole('option', { name: 'Apple', exact: true });
  await apple.click();

  const heading = page.getByRole('heading', { level: 1, name: 'Apple' });
  await expect(page.getByRole('article').first()).toBeInViewport();
  if (isMobile) {
    // The list is above the results, so the page moves on to them.
    await expect(heading).toBeFocused();
    await expect(heading).toBeInViewport({ ratio: 1 });
  } else {
    await expect(apple).toBeFocused();
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  }
});

test('beside the results, the ingredient menu follows the page', async ({ page, isMobile }) => {
  test.skip(isMobile, 'On phones the menu is above the results.');
  await page.setViewportSize({ width: 1360, height: 1200 });
  await page.goto('/');
  const menu = page.getByRole('region', { name: 'Choose an ingredient' });

  await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
  await expect(menu).toBeInViewport({ ratio: 1 });
  // It fills the screen, except for a 16px margin above and below.
  expect(await menu.boundingBox()).toMatchObject({ y: 16, height: 1200 - 2 * 16 });

  const apple = page.getByRole('option', { name: 'Apple', exact: true });
  await apple.click();
  await expect(page.getByRole('heading', { level: 1, name: 'Apple' })).toBeInViewport({ ratio: 1 });
  await expect(apple).toBeFocused();
});
