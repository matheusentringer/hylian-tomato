import type { CategoryId } from '../categories';
import type { DishTypeId } from '../dishTypes';
import type { GameSpecific } from '../games';
import type { IngredientId } from '../ingredients';

/** Things the pot accepts that are not in the ingredient list. */
export type UnlistedIngredientId = 'failedMix' | 'inedibleMaterial';

/** One space in the pot, and what can fill it. */
export type RecipeSlot =
  | { kind: 'ingredient'; options: readonly IngredientId[] }
  | { kind: 'category'; category: CategoryId; differentKinds: number }
  | { kind: 'unlisted'; unlisted: UnlistedIngredientId };

/** A recipe as written in the files of this folder. Its name lives in src/locales. */
export interface RecipeEntry extends GameSpecific {
  id: string;
  /** Number in the Tears of the Kingdom recipe book. Breath of the Wild has no numbers. */
  cookbookNumber?: number;
  /** Whether src/locales has a short note about this recipe. */
  hasNote?: boolean;
  slots: readonly RecipeSlot[];
}

export interface Recipe extends RecipeEntry {
  dishType: DishTypeId;
}

/** Exactly this ingredient. */
export function item(ingredient: IngredientId): RecipeSlot {
  return { kind: 'ingredient', options: [ingredient] };
}

/** One of a few specific ingredients. */
export function oneOf(...options: IngredientId[]): RecipeSlot {
  return { kind: 'ingredient', options };
}

/** Any ingredient of a category. */
export function anyOf(category: CategoryId): RecipeSlot {
  return { kind: 'category', category, differentKinds: 1 };
}

/** Several ingredients of the same category, all different from each other. */
export function differentKindsOf(category: CategoryId, differentKinds: number): RecipeSlot {
  return { kind: 'category', category, differentKinds };
}

export function unlisted(id: UnlistedIngredientId): RecipeSlot {
  return { kind: 'unlisted', unlisted: id };
}
