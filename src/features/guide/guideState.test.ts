import { describe, expect, test } from 'vitest';
import {
  type GuideState,
  initialState,
  parseGuideState,
  serializeGuideState,
  switchGame,
} from './guideState';

describe('page address', () => {
  test('is empty for the initial state', () => {
    expect(serializeGuideState(initialState)).toBe('');
    expect(parseGuideState('')).toEqual(initialState);
  });

  test('keeps every choice', () => {
    const state: GuideState = {
      game: 'botw',
      view: 'allRecipes',
      ingredient: 'hearty-durian',
      effect: 'hearty',
      dishType: 'riceAndCurry',
      recipeQuery: 'salt & rice',
    };

    expect(parseGuideState(serializeGuideState(state))).toEqual(state);
  });

  test('ignores values that do not exist in the game', () => {
    const state = parseGuideState('?game=botw&ingredient=hylian-tomato&effect=sunny&type=pizza');

    expect(state).toMatchObject({ game: 'botw', ingredient: 'mighty-carp' });
    expect(state.effect).toBeUndefined();
    expect(state.dishType).toBeUndefined();
  });
});

describe('switching games', () => {
  test('keeps choices that exist in both', () => {
    const state: GuideState = { ...initialState, ingredient: 'apple', effect: 'mighty' };

    expect(switchGame(state, 'botw')).toEqual({ ...state, game: 'botw' });
  });

  test('replaces choices that the new game does not have', () => {
    const state: GuideState = { ...initialState, effect: 'sunny' };

    expect(switchGame(state, 'botw')).toMatchObject({
      ingredient: 'mighty-carp',
      effect: undefined,
    });
  });
});
