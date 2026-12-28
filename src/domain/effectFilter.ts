import { type EffectId, effectIds } from '../data/effects';
import type { IngredientId } from '../data/ingredients';
import { getPossibleEffects } from './effectOutcome';
import { type GameRecipe, type GameSlot, getIngredient, type NarrowedOptions } from './gameRecipes';

/** A recipe that can give the chosen effect, showing only the ingredients that lead to it. */
export interface EffectRecipe extends GameRecipe {
  /** Several slots could bring the effect, but one is enough if the others are neutral. */
  oneSourceIsEnough: boolean;
}

export function filterByEffect(recipes: readonly GameRecipe[], effect: EffectId): EffectRecipe[] {
  return recipes.flatMap((recipe) => narrowToEffect(recipe, effect) ?? []);
}

/** The effects that at least one of these recipes can give, in menu order. */
export function getAvailableEffects(recipes: readonly GameRecipe[]): EffectId[] {
  return effectIds.filter((effect) => recipes.some((recipe) => narrowToEffect(recipe, effect)));
}

/** The effect of an ingredient that makes the chosen effect impossible, if there is one. */
export function getConflictingEffect(
  ingredient: IngredientId,
  chosenEffect: EffectId,
): EffectId | undefined {
  const { effect } = getIngredient(ingredient);
  return effect === chosenEffect ? undefined : effect;
}

function narrowToEffect(recipe: GameRecipe, effect: EffectId): EffectRecipe | undefined {
  const slots = recipe.slots.map((slot) => ({ slot, usable: splitUsableOptions(slot, effect) }));
  const sources = slots.filter(({ usable }) => usable.withEffect.length > 0);

  if (sources.length === 0 || !slots.every(({ slot, usable }) => canBeFilled(slot, usable))) {
    return undefined;
  }
  return {
    ...recipe,
    slots: slots.map(({ slot, usable }) => narrowSlot(slot, usable)),
    oneSourceIsEnough:
      sources.length > 1 && sources.some(({ usable }) => usable.neutral.length > 0),
  };
}

function splitUsableOptions({ options }: GameSlot, effect: EffectId): NarrowedOptions {
  return {
    withEffect: options.filter((id) => getIngredient(id).effect === effect),
    neutral: options.filter((id) => getIngredient(id).effect === undefined),
  };
}

function canBeFilled(slot: GameSlot, { withEffect, neutral }: NarrowedOptions): boolean {
  return withEffect.length + neutral.length >= getKindsNeeded(slot);
}

function narrowSlot(slot: GameSlot, { withEffect, neutral }: NarrowedOptions): GameSlot {
  const everyOptionIsEquivalent = getPossibleEffects(slot).length <= 1;
  if (everyOptionIsEquivalent) {
    return slot;
  }
  // Neutral ingredients only appear when those with the effect cannot fill the slot.
  const needsNeutral = withEffect.length < getKindsNeeded(slot);
  return { ...slot, narrowed: { withEffect, neutral: needsNeutral ? neutral : [] } };
}

function getKindsNeeded(slot: GameSlot): number {
  return slot.kind === 'category' ? slot.differentKinds : 1;
}
