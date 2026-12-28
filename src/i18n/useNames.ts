import { useTranslation } from 'react-i18next';
import type { Names } from '../domain/search';
import type { resources } from './resources';

type RecipeTextId = keyof (typeof resources)['en']['recipes'];

/** Names of the game's things in the current language. */
export function useNames(): Names {
  const { t } = useTranslation([
    'recipes',
    'ingredients',
    'ingredientGroups',
    'categories',
    'unlistedIngredients',
  ]);

  return {
    // Tests guarantee that every recipe has a name.
    recipe: (id) => t(`recipes:${id as RecipeTextId}`),
    ingredient: (id) => t(`ingredients:${id}`),
    ingredientGroup: (id) => t(`ingredientGroups:${id}`),
    category: (id) => t(`categories:${id}.name`),
    unlistedIngredient: (id) => t(`unlistedIngredients:${id}`),
  };
}
