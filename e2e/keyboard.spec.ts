import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  // Keys pressed before the page is drawn would be lost.
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('choosing and clearing an effect keeps the focus on the filter', async ({ page }) => {
  const effect = page.getByRole('combobox', { name: 'Effect' });
  await effect.focus();
  await effect.selectOption('mighty');
  await expect(page.getByRole('button', { name: 'Clear effect' })).toBeVisible();
  await expect(effect).toBeFocused();

  await page.getByRole('button', { name: 'Clear effect' }).press('Enter');
  await expect(effect).toHaveValue('');
  await expect(effect).toBeFocused();
});

test('a skip link leads straight to the recipes', async ({ page }) => {
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to recipes' });
  await expect(skipLink).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});

test('the ingredient list is a single stop, with arrow keys inside', async ({ page }) => {
  const option = (name: string) => page.getByRole('option', { name, exact: true });
  await page.getByRole('searchbox', { name: 'Choose an ingredient' }).focus();

  await page.keyboard.press('Tab');
  await expect(option('Hylian Tomato')).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(option('Fire Fruit')).toBeFocused();
  await page.keyboard.press('Home');
  await expect(option('Apple')).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(option('Apple')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: /^All \(/ })).toBeFocused();
});

test('every focused control has a visible outline', async ({ page }) => {
  for (let step = 0; step < 15; step++) {
    await page.keyboard.press('Tab');
    const outline = await page.evaluate(() => {
      const focused = document.activeElement ?? document.body;
      return { name: focused.textContent, width: getComputedStyle(focused).outlineWidth };
    });
    expect(outline.width, `outline of "${outline.name}"`).toBe('2px');
  }
});
