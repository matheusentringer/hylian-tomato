import { expect, test } from 'vitest';
import type { EffectId } from '../data/effects';
import { findRecipe } from '../test/findRecipe';
import { filterByEffect, getConflictingEffect } from './effectFilter';
import { getGameRecipes } from './gameRecipes';

const recipes = getGameRecipes('totk');

function narrowedSlots(recipeId: string, effect: EffectId) {
  const recipe = findRecipe(filterByEffect(recipes, effect), recipeId);
  return recipe.slots.map(({ narrowed }) => narrowed);
}

test('leaves out recipes that cannot give the effect', () => {
  const ids = filterByEffect(recipes, 'mighty').map(({ id }) => id);

  expect(ids).toContain('mushroom-skewer');
  expect(ids).not.toContain('sauteed-peppers');
});

test('categories show only the ingredients with the effect', () => {
  expect(narrowedSlots('mushroom-skewer', 'mighty')).toEqual([
    { withEffect: ['razorshroom'], neutral: [] },
  ]);
});

test('categories without the effect show neutral ingredients', () => {
  const [, mushrooms] = narrowedSlots('fruit-and-mushroom-mix', 'swimSpeed');

  expect(mushrooms).toEqual({ withEffect: [], neutral: ['hylian-shroom', 'skyshroom'] });
});

test('neutral ingredients complete recipes that need more kinds than the effect has', () => {
  const [fruit] = narrowedSlots('copious-simmered-fruit', 'mighty');

  expect(fruit?.withEffect).toEqual(['mighty-bananas']);
  expect(fruit?.neutral).toContain('apple');
});

test('tells when a single source of the effect is enough', () => {
  const mighty = filterByEffect(recipes, 'mighty');

  expect(findRecipe(mighty, 'fish-and-mushroom-skewer').oneSourceIsEnough).toBe(true);
  expect(findRecipe(mighty, 'mushroom-skewer').oneSourceIsEnough).toBe(false);
});

test('finds the effect that makes an ingredient incompatible with the filter', () => {
  expect(getConflictingEffect('hydromelon', 'mighty')).toBe('chilly');
  expect(getConflictingEffect('mighty-bananas', 'mighty')).toBeUndefined();
  expect(getConflictingEffect('apple', 'mighty')).toBeUndefined();
});
