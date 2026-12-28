import { describe, expect, test } from 'vitest';
import { resources } from '../i18n/resources';
import { categories } from './categories';
import { dishTypeIds } from './dishTypes';
import { effectIds } from './effects';
import { type GameId, isAvailableIn } from './games';
import { ingredientGroups } from './ingredientGroups';
import { type Ingredient, ingredients } from './ingredients';
import { recipes } from './recipes';

const allIngredients: Ingredient[] = Object.values(ingredients);

function recipesIn(game: GameId) {
  return recipes.filter((recipe) => isAvailableIn(game, recipe));
}

function ingredientsIn(game: GameId) {
  return allIngredients.filter((ingredient) => isAvailableIn(game, ingredient));
}

function sorted(values: Iterable<string>) {
  return [...values].sort();
}

describe('totals', () => {
  test.each([
    { game: 'totk', recipeCount: 160, ingredientCount: 108, effectCount: 19 },
    { game: 'botw', recipeCount: 128, ingredientCount: 90, effectCount: 11 },
  ] as const)('$game', ({ game, recipeCount, ingredientCount, effectCount }) => {
    const effects = new Set(ingredientsIn(game).flatMap(({ effect }) => effect ?? []));

    expect(recipesIn(game)).toHaveLength(recipeCount);
    expect(ingredientsIn(game)).toHaveLength(ingredientCount);
    expect(effects.size).toBe(effectCount);
  });

  test.each([
    { dishType: 'skewers', totk: 12, botw: 12 },
    { dishType: 'meat', totk: 13, botw: 10 },
    { dishType: 'fishAndSeafood', totk: 10, botw: 9 },
    { dishType: 'vegetablesAndFruit', totk: 20, botw: 15 },
    { dishType: 'soupsAndStews', totk: 16, botw: 12 },
    { dishType: 'riceAndCurry', totk: 35, botw: 28 },
    { dishType: 'breadsAndPies', totk: 5, botw: 3 },
    { dishType: 'omelets', totk: 4, botw: 3 },
    { dishType: 'sweetsAndDrinks', totk: 19, botw: 17 },
    { dishType: 'oddities', totk: 12, botw: 7 },
    { dishType: 'elixirs', totk: 14, botw: 12 },
  ])('$dishType', ({ dishType, totk, botw }) => {
    const countIn = (game: GameId) =>
      recipesIn(game).filter((recipe) => recipe.dishType === dishType).length;

    expect({ totk: countIn('totk'), botw: countIn('botw') }).toEqual({ totk, botw });
  });
});

describe('recipes', () => {
  test('have unique ids', () => {
    const ids = recipes.map(({ id }) => id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  test('have a unique cookbook number exactly when they exist in Tears of the Kingdom', () => {
    const numbers = recipesIn('totk').map(({ cookbookNumber }) => cookbookNumber);
    const onlyInBotw = recipes.filter(({ onlyIn }) => onlyIn === 'botw');

    expect(numbers).not.toContain(undefined);
    expect(new Set(numbers).size).toBe(numbers.length);
    expect(onlyInBotw.every(({ cookbookNumber }) => cookbookNumber === undefined)).toBe(true);
  });

  test('use every category', () => {
    const usedCategories = recipes.flatMap(({ slots }) =>
      slots.flatMap((slot) => (slot.kind === 'category' ? slot.category : [])),
    );

    expect(sorted(new Set(usedCategories))).toEqual(sorted(Object.keys(categories)));
  });
});

test('every ingredient family belongs to exactly one group of the ingredient list', () => {
  const families = new Set(allIngredients.map(({ family }) => family));

  expect(sorted(ingredientGroups.flatMap((group) => group.families))).toEqual(sorted(families));
});

describe('English texts match the data', () => {
  const texts = resources.en;

  test.each([
    { name: 'recipes', ids: recipes.map(({ id }) => id), text: texts.recipes },
    {
      name: 'recipe notes',
      ids: recipes.filter(({ hasNote }) => hasNote).map(({ id }) => id),
      text: texts.recipeNotes,
    },
    { name: 'ingredients', ids: Object.keys(ingredients), text: texts.ingredients },
    {
      name: 'ingredient groups',
      ids: ingredientGroups.map(({ id }) => id),
      text: texts.ingredientGroups,
    },
    { name: 'categories', ids: Object.keys(categories), text: texts.categories },
    { name: 'effects', ids: effectIds, text: texts.effects },
    { name: 'dish types', ids: dishTypeIds, text: texts.dishTypes },
  ])('$name', ({ ids, text }) => {
    expect(sorted(Object.keys(text))).toEqual(sorted(ids));
  });

  test('categories that ask for different kinds have a text for it', () => {
    const askedFor = recipes.flatMap(({ slots }) =>
      slots.flatMap((slot) =>
        slot.kind === 'category' && slot.differentKinds > 1 ? slot.category : [],
      ),
    );
    const withText = Object.entries(texts.categories)
      .filter(([, text]) => 'differentKinds' in text)
      .map(([category]) => category);

    expect(sorted(withText)).toEqual(sorted(new Set(askedFor)));
  });
});
