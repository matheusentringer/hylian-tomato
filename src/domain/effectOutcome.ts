import type { EffectId } from '../data/effects';
import type { IngredientId } from '../data/ingredients';
import { type GameSlot, getIngredient } from './gameRecipes';

/**
 * What happens to the effect of a dish.
 *
 * The rule of both games: different effects in the same dish cancel each other,
 * and neutral ingredients do not interfere.
 */
export type EffectOutcome =
  /** The recipe gives this effect whatever the player picks. */
  | { kind: 'guaranteed'; effect: EffectId }
  /** `source` always brings the effect, but only `keepers` preserve it in the other slots. */
  | { kind: 'cancelable'; effect: EffectId; source: GameSlot; keepers: readonly IngredientId[] }
  /** `sources` always bring an effect, and no choice of ingredients can keep it. */
  | { kind: 'alwaysCanceled'; sources: readonly GameSlot[] }
  /** The effect, if any, depends entirely on what the player picks. */
  | { kind: 'notGuaranteed' };

/** `undefined` stands for neutral ingredients. */
type PossibleEffect = EffectId | undefined;

export function getEffectOutcome(slots: readonly GameSlot[]): EffectOutcome {
  const sources = slots.filter((slot) => getFixedEffect(slot) !== undefined);
  const openSlots = slots.filter((slot) => getPossibleEffects(slot).length > 1);
  const [source] = sources;
  const effect = source && getFixedEffect(source);

  if (!source || !effect) {
    return { kind: 'notGuaranteed' };
  }
  if (sources.some((other) => getFixedEffect(other) !== effect)) {
    return { kind: 'alwaysCanceled', sources };
  }
  if (openSlots.length === 0) {
    return { kind: 'guaranteed', effect };
  }

  const keepersBySlot = openSlots.map((slot) =>
    slot.options.filter((id) => keepsEffect(id, effect)),
  );
  if (keepersBySlot.some((keepers) => keepers.length === 0)) {
    return { kind: 'alwaysCanceled', sources };
  }
  return { kind: 'cancelable', effect, source, keepers: [...new Set(keepersBySlot.flat())] };
}

export interface EffectGroup {
  /** `undefined` for the group of neutral ingredients, which comes last. */
  effect: PossibleEffect;
  ingredients: readonly IngredientId[];
}

export function groupByEffect(options: readonly IngredientId[]): EffectGroup[] {
  const effects = [...new Set(options.map((id) => getIngredient(id).effect))];
  const neutralLast = effects.sort((a, b) => Number(a === undefined) - Number(b === undefined));

  return neutralLast.map((effect) => ({
    effect,
    ingredients: options.filter((id) => getIngredient(id).effect === effect),
  }));
}

/** Every effect a slot can bring, depending on the ingredient. */
export function getPossibleEffects({ options }: GameSlot): PossibleEffect[] {
  return [...new Set(options.map((id) => getIngredient(id).effect))];
}

/** The effect a slot brings no matter which ingredient fills it. */
export function getFixedEffect(slot: GameSlot): PossibleEffect {
  const possibleEffects = getPossibleEffects(slot);
  return possibleEffects.length === 1 ? possibleEffects[0] : undefined;
}

function keepsEffect(id: IngredientId, effect: EffectId): boolean {
  const ingredientEffect = getIngredient(id).effect;
  return ingredientEffect === undefined || ingredientEffect === effect;
}
