import type { Names } from '../domain/search';
import { resources } from '../i18n/resources';

const texts = resources.en;
const recipeNames: Record<string, string> = texts.recipes;

export const englishNames: Names = {
  recipe: (id) => recipeNames[id] ?? id,
  ingredient: (id) => texts.ingredients[id],
  ingredientGroup: (id) => texts.ingredientGroups[id],
  category: (id) => texts.categories[id].name,
  unlistedIngredient: (id) => texts.unlistedIngredients[id],
};
