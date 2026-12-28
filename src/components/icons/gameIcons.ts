import type { EffectId } from '../../data/effects';
import type { IngredientId } from '../../data/ingredients';

/** Every image inside src/assets/icons, found automatically at build time. */
const iconUrls = import.meta.glob<string>('/src/assets/icons/**/*.webp', {
  eager: true,
  import: 'default',
  query: '?no-inline',
});

/** `undefined` when there is no image, so that the line drawing is shown instead. */
export function getIngredientIconUrl(ingredient: IngredientId): string | undefined {
  return iconUrls[`/src/assets/icons/ingredients/${ingredient}.webp`];
}

export function getRecipeIconUrl(recipeId: string): string | undefined {
  return iconUrls[`/src/assets/icons/recipes/${recipeId}.webp`];
}

export function getEffectIconUrl(effect: EffectId): string | undefined {
  return iconUrls[`/src/assets/icons/effects/${effect}.webp`];
}
