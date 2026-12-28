import { readdirSync } from 'node:fs';
import { expect, test } from 'vitest';
import { effectIds } from '../../data/effects';
import { gameIds } from '../../data/games';
import { getGameIngredients, getGameRecipes } from '../../domain/gameRecipes';
import { getEffectIconUrl, getIngredientIconUrl, getRecipeIconUrl } from './gameIcons';

const listIcons = (folder: string) => readdirSync(`src/assets/icons/${folder}`).sort();

/** One file per id, even when it exists in both games. */
const toFileNames = (ids: readonly string[]) => [...new Set(ids)].map((id) => `${id}.webp`).sort();

test('every ingredient has an icon, and no icon is left over', () => {
  const ids = gameIds.flatMap((game) => getGameIngredients(game));

  expect(listIcons('ingredients')).toEqual(toFileNames(ids));
});

test('every recipe has an icon, and no icon is left over', () => {
  const ids = gameIds.flatMap((game) => getGameRecipes(game)).map(({ id }) => id);

  expect(listIcons('recipes')).toEqual(toFileNames(ids));
});

test('every effect has an icon, and no icon is left over', () => {
  expect(listIcons('effects')).toEqual(toFileNames(effectIds));
});

test('icons are found by id', () => {
  expect(getIngredientIconUrl('hylian-tomato')).toContain('hylian-tomato');
  expect(getRecipeIconUrl('warm-milk')).toContain('warm-milk');
  expect(getEffectIconUrl('hearty')).toContain('hearty');
  expect(getRecipeIconUrl('unknown-dish')).toBeUndefined();
});
