import { type CategoryId, categories, type IngredientCategory } from '../data/categories';
import { type GameId, isAvailableIn } from '../data/games';
import { type Ingredient, type IngredientId, ingredients } from '../data/ingredients';
import { recipes } from '../data/recipes';
import type { Recipe, RecipeSlot } from '../data/recipes/recipe';

/** A recipe slot with every ingredient of the chosen game that fits in it. */
export type GameSlot = RecipeSlot & {
  options: readonly IngredientId[];
  /** Set by the effect filter: the only options worth showing for the chosen effect. */
  narrowed?: NarrowedOptions;
};

export interface NarrowedOptions {
  withEffect: readonly IngredientId[];
  /** Fill the slot without canceling the effect. */
  neutral: readonly IngredientId[];
}

export interface GameRecipe extends Omit<Recipe, 'slots'> {
  slots: readonly GameSlot[];
}

const allIngredientIds = Object.keys(ingredients) as IngredientId[];

export function getIngredient(id: IngredientId): Ingredient {
  return ingredients[id];
}

export function getGameIngredients(game: GameId): IngredientId[] {
  return allIngredientIds.filter((id) => isAvailableIn(game, getIngredient(id)));
}

export function getGameRecipes(game: GameId): GameRecipe[] {
  return inCookbookOrder(recipes)
    .filter((recipe) => isAvailableIn(game, recipe))
    .map((recipe) => ({
      ...recipe,
      slots: recipe.slots.map((slot) => toGameSlot(slot, game)),
    }));
}

/** The options of a slot that should be on screen. */
export function getVisibleOptions({ options, narrowed }: GameSlot): readonly IngredientId[] {
  return narrowed ? [...narrowed.withEffect, ...narrowed.neutral] : options;
}

/** Recipes without a number stay next to the one written before them in the data files. */
function inCookbookOrder(unordered: readonly Recipe[]): Recipe[] {
  let lastNumber = 0;
  const positioned = unordered.map((recipe) => {
    lastNumber = recipe.cookbookNumber ?? lastNumber;
    return { recipe, position: lastNumber };
  });

  return positioned.sort((a, b) => a.position - b.position).map(({ recipe }) => recipe);
}

function toGameSlot(slot: RecipeSlot, game: GameId): GameSlot {
  switch (slot.kind) {
    case 'unlisted':
      return { ...slot, options: [] };

    case 'ingredient':
      return {
        ...slot,
        options: slot.options.filter((id) => isAvailableIn(game, getIngredient(id))),
      };

    case 'category': {
      const options = getCategoryIngredients(slot.category, game);
      const [firstOption] = options;

      // A category with a single ingredient in this game is just that ingredient.
      // "Monster part" is the exception: it already stands for many items.
      if (options.length === 1 && firstOption !== 'monster-part') {
        return { kind: 'ingredient', options };
      }
      return { ...slot, options };
    }
  }
}

function getCategoryIngredients(categoryId: CategoryId, game: GameId): IngredientId[] {
  const category: IngredientCategory = categories[categoryId];

  return getGameIngredients(game).filter((id) => {
    const belongs =
      category.families?.includes(getIngredient(id).family) || category.ingredients?.includes(id);

    return belongs && !category.except?.includes(id);
  });
}
