import { describe, expect, test } from 'vitest';
import { gameIds } from '../data/games';
import auditedResults from '../test/auditedResults.json';
import { filterByEffect, getAvailableEffects } from './effectFilter';
import { getEffectOutcome } from './effectOutcome';
import { getGameIngredients, getGameRecipes } from './gameRecipes';
import { findRecipesWith } from './ingredientFilter';

/**
 * auditedResults.json was recorded after checking the data against several sources, as described in
 * docs/data-sources.md. Update it only together with a correction that has sources of its own.
 */
describe.each(gameIds)('same results as in the data audit in %s', (game) => {
  const expected = auditedResults[game];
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

    expect(outcomes).toEqual(expected.effectOutcomes);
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
