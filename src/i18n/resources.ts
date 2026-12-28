import enCategories from '../locales/en/categories.json';
import enCommon from '../locales/en/common.json';
import enDishTypes from '../locales/en/dishTypes.json';
import enEffects from '../locales/en/effects.json';
import enGuide from '../locales/en/guide.json';
import enIngredientGroups from '../locales/en/ingredientGroups.json';
import enIngredients from '../locales/en/ingredients.json';
import enRecipeCard from '../locales/en/recipeCard.json';
import enRecipeNotes from '../locales/en/recipeNotes.json';
import enRecipes from '../locales/en/recipes.json';
import enUnlistedIngredients from '../locales/en/unlistedIngredients.json';

export const defaultLanguage = 'en';
export const defaultNamespace = 'common';

/** To add a language, create its folder in src/locales and register it here. */
export const resources = {
  en: {
    categories: enCategories,
    common: enCommon,
    dishTypes: enDishTypes,
    effects: enEffects,
    guide: enGuide,
    ingredientGroups: enIngredientGroups,
    ingredients: enIngredients,
    recipeCard: enRecipeCard,
    recipeNotes: enRecipeNotes,
    recipes: enRecipes,
    unlistedIngredients: enUnlistedIngredients,
  },
} as const;
