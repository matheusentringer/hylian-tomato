import type { IngredientId } from '../data/ingredients';
import type { GameRecipe, GameSlot } from './gameRecipes';

export interface IngredientMatches<R extends GameRecipe> {
  /** Recipes that name the ingredient. */
  needsItem: R[];
  /** Recipes where it only fits as part of a category, such as "any fish". */
  acceptsByCategory: R[];
}

export function findRecipesWith<R extends GameRecipe>(
  recipes: readonly R[],
  ingredient: IngredientId,
): IngredientMatches<R> {
  const accepting = recipes.filter(({ slots }) => slots.some((slot) => accepts(slot, ingredient)));
  const namesIngredient = ({ slots }: R) =>
    slots.some((slot) => slot.kind === 'ingredient' && accepts(slot, ingredient));

  return {
    needsItem: accepting.filter(namesIngredient),
    acceptsByCategory: accepting.filter((recipe) => !namesIngredient(recipe)),
  };
}

export function accepts(slot: GameSlot, ingredient: IngredientId): boolean {
  return slot.options.includes(ingredient);
}
