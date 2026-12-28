import { expect, test } from 'vitest';
import type { GameId } from '../data/games';
import { findRecipe } from '../test/findRecipe';
import { getEffectOutcome, groupByEffect } from './effectOutcome';
import { getGameRecipes } from './gameRecipes';

function outcomeOf(recipeId: string, game: GameId = 'totk') {
  return getEffectOutcome(findRecipe(getGameRecipes(game), recipeId).slots);
}

test('neutral ingredients keep the effect of the others', () => {
  expect(outcomeOf('pepper-steak')).toEqual({ kind: 'guaranteed', effect: 'spicy' });
});

test('a category can cancel the effect of a fixed ingredient', () => {
  const outcome = outcomeOf('glazed-mushrooms');

  expect(outcome).toMatchObject({
    kind: 'cancelable',
    effect: 'energizing',
    source: { options: ['courser-bee-honey'] },
    keepers: expect.arrayContaining(['hylian-shroom', 'stamella-shroom']),
  });
  expect(outcome).not.toMatchObject({ keepers: expect.arrayContaining(['razorshroom']) });
});

test('fixed ingredients with different effects always cancel out', () => {
  expect(outcomeOf('creamy-heart-soup').kind).toBe('alwaysCanceled');
});

test('the effect always cancels out when no option of a category can keep it', () => {
  expect(outcomeOf('seafood-paella-botw', 'botw').kind).toBe('alwaysCanceled');
});

test('nothing is promised when the effect depends on the player', () => {
  expect(outcomeOf('mushroom-skewer')).toEqual({ kind: 'notGuaranteed' });
});

test('options are grouped by effect, with neutral ones last', () => {
  expect(groupByEffect(['apple', 'hydromelon', 'wildberry', 'voltfruit'])).toEqual([
    { effect: 'chilly', ingredients: ['hydromelon'] },
    { effect: 'electro', ingredients: ['voltfruit'] },
    { effect: undefined, ingredients: ['apple', 'wildberry'] },
  ]);
});
