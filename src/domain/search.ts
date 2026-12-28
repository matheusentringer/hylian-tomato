import type { CategoryId } from '../data/categories';
import { type IngredientGroupId, ingredientGroups } from '../data/ingredientGroups';
import type { IngredientFamily, IngredientId } from '../data/ingredients';
import type { UnlistedIngredientId } from '../data/recipes/recipe';
import { type GameRecipe, type GameSlot, getIngredient, getVisibleOptions } from './gameRecipes';

/** Looks up names in the current language, so that searching works in any of them. */
export interface Names {
  recipe(id: string): string;
  ingredient(id: IngredientId): string;
  ingredientGroup(id: IngredientGroupId): string;
  category(id: CategoryId): string;
  unlistedIngredient(id: UnlistedIngredientId): string;
}

export interface IngredientGroup {
  id: IngredientGroupId;
  ingredients: IngredientId[];
}

/** Finds recipes by their name or by the ingredients they show. */
export function searchRecipes<R extends GameRecipe>(
  recipes: readonly R[],
  query: string,
  names: Names,
): R[] {
  return recipes.filter((recipe) =>
    matches(query, [
      names.recipe(recipe.id),
      ...recipe.slots.flatMap((slot) => getSlotNames(slot, names)),
    ]),
  );
}

/** Finds ingredients by their name or by the name of their group. Empty groups are left out. */
export function searchIngredientGroups(
  ingredients: readonly IngredientId[],
  query: string,
  names: Names,
): IngredientGroup[] {
  return ingredientGroups
    .map(({ id, families }) => ({
      id,
      ingredients: ingredients.filter((ingredient) => {
        const groupFamilies: readonly IngredientFamily[] = families;
        return (
          groupFamilies.includes(getIngredient(ingredient).family) &&
          matches(query, [names.ingredient(ingredient), names.ingredientGroup(id)])
        );
      }),
    }))
    .filter((group) => group.ingredients.length > 0);
}

function getSlotNames(slot: GameSlot, names: Names): string[] {
  if (slot.kind === 'unlisted') {
    return [names.unlistedIngredient(slot.unlisted)];
  }
  const visibleOptions = getVisibleOptions(slot);
  const optionNames = visibleOptions.map((id) => names.ingredient(id));
  const showsCategory = slot.kind === 'category' && visibleOptions.length > 1;

  return showsCategory ? [names.category(slot.category), ...optionNames] : optionNames;
}

function matches(query: string, texts: readonly string[]): boolean {
  const normalizedQuery = normalize(query.trim());
  return texts.some((text) => normalize(text).includes(normalizedQuery));
}

/** Ignores case and accents: "saute" finds "Sautéed Peppers". */
function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}
