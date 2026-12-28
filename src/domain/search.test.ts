import { describe, expect, test } from 'vitest';
import { englishNames } from '../test/englishNames';
import { filterByEffect } from './effectFilter';
import { getGameIngredients, getGameRecipes } from './gameRecipes';
import { searchIngredientGroups, searchRecipes } from './search';

const recipes = getGameRecipes('totk');

describe('recipes', () => {
  const search = (query: string, from = recipes) =>
    searchRecipes(from, query, englishNames).map(({ id }) => id);

  test('are found by name, ignoring case, accents and outer spaces', () => {
    expect(search('  SAUTEED peppers ')).toEqual(['sauteed-peppers']);
  });

  test('are found by the ingredients of their categories', () => {
    expect(search('sanke carp')).toContain('fish-skewer');
  });

  test('are found by category', () => {
    expect(search('mushroom')).toContain('salt-grilled-mushrooms');
  });

  test('are not found by ingredients that their category excludes', () => {
    expect(search('fruit')).toContain('honeyed-fruits');
    expect(search('apple')).not.toContain('honeyed-fruits');
  });

  test('are not found by ingredients hidden by the effect filter', () => {
    const mighty = filterByEffect(recipes, 'mighty');

    expect(search('apple')).toContain('simmered-fruit');
    expect(search('apple', mighty)).not.toContain('simmered-fruit');
  });

  test('are all listed when the search is empty', () => {
    expect(search(' ')).toHaveLength(recipes.length);
  });
});

describe('ingredient groups', () => {
  const search = (query: string) =>
    searchIngredientGroups(getGameIngredients('totk'), query, englishNames);

  test('keep only the matching ingredients', () => {
    expect(search('carp')).toEqual([
      { id: 'fish', ingredients: ['mighty-carp', 'armored-carp', 'sanke-carp'] },
    ]);
  });

  test('are shown whole when their own name matches', () => {
    expect(search('nuts')).toEqual([{ id: 'nuts', ingredients: ['acorn', 'chickaloo-tree-nut'] }]);
  });
});
