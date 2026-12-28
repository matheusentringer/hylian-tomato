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
