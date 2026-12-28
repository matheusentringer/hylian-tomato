import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

const TOUCH_TARGET = 44;

const screens = {
  'by ingredient': '/',
  'by ingredient, with an effect': '/?game=botw&ingredient=mighty-carp&effect=mighty',
  'effect canceled by the ingredient': '/?ingredient=hydromelon&effect=mighty',
  'all recipes in Tears of the Kingdom': '/?view=allRecipes',
  'all recipes in Breath of the Wild': '/?game=botw&view=allRecipes',
  'no recipe found': '/?view=allRecipes&q=xyz',
};

for (const [name, address] of Object.entries(screens)) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(address);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });

    test('has no known accessibility problem, including contrast', async ({ page }) => {
      const { violations } = await new AxeBuilder({ page }).analyze();
      const summary = violations.map(({ id, nodes }) => ({
        id,
        count: nodes.length,
        example: nodes[0]?.html,
      }));

      expect(summary).toEqual([]);
    });

    test('has controls that are easy to touch', async ({ page }) => {
      expect(await findSmallControls(page)).toEqual([]);
    });

    test('fits narrow screens without scrolling sideways', async ({ page }) => {
      for (const width of [320, 375, 768]) {
        await page.setViewportSize({ width, height: 800 });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  });
}

/** Links inside sentences are left out, as the accessibility guidelines allow. */
function findSmallControls(page: Page) {
  return page.locator('button, input, select').evaluateAll(
    (controls, minimum) =>
      controls
        .map((control) => ({ control, box: control.getBoundingClientRect() }))
        .filter(({ box }) => Math.min(box.width, box.height) < minimum)
        .map(({ control, box }) => `${control.outerHTML} ${box.width}x${box.height}`),
    TOUCH_TARGET,
  );
}
