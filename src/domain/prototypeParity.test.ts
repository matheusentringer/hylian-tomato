import { describe, expect, test } from 'vitest';
import { gameIds } from '../data/games';
import prototypeResults from '../test/prototypeResults.json';
import { filterByEffect, getAvailableEffects } from './effectFilter';
import { getEffectOutcome } from './effectOutcome';
import { getGameIngredients, getGameRecipes } from './gameRecipes';
import { findRecipesWith } from './ingredientFilter';

/** The prototype showed no warning for these, although their fixed ingredients cancel out. */
const correctedOutcomes = {
  totk: { 'creamy-heart-soup': ['alwaysCanceled'], 'noble-pursuit': ['alwaysCanceled'] },
  botw: { 'creamy-heart-soup': ['alwaysCanceled'] },
};

/** prototypeResults.json was recorded by running the original HTML prototype. */
describe.each(gameIds)('same results as the prototype in %s', (game) => {
  const expected = prototypeResults[game];
  const recipes = getGameRecipes(game);

  test('recipe order', () => {
    expect(recipes.map(({ id }) => id)).toEqual(expected.recipeOrder);
  });

  test('effect outcomes', () => {
    const outcomes: Record<string, string[]> = {};

    for (const { id, slots } of recipes) {
      const outcome = getEffectOutcome(slots);

      if (outcome.kind === 'guaranteed') {
        outcomes[id] = [outcome.kind, outcome.effect];
      } else if (outcome.kind !== 'notGuaranteed') {
        outcomes[id] = [outcome.kind];
      }
    }

    expect(outcomes).toEqual({ ...expected.effectOutcomes, ...correctedOutcomes[game] });
  });

  test('recipes per effect', () => {
    const counts = getAvailableEffects(recipes).map((effect) => [
      effect,
      filterByEffect(recipes, effect).length,
    ]);

    expect(Object.fromEntries(counts)).toEqual(expected.recipeCountByEffect);
  });

  test('recipes per ingredient', () => {
    const counts = getGameIngredients(game).map((ingredient) => {
      const { needsItem, acceptsByCategory } = findRecipesWith(recipes, ingredient);
      return [
        ingredient,
        { needsItem: needsItem.length, acceptsByCategory: acceptsByCategory.length },
      ];
    });

    expect(Object.fromEntries(counts)).toEqual(expected.recipeCountByIngredient);
  });
});
