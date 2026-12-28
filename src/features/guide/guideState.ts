import { type DishTypeId, dishTypeIds } from '../../data/dishTypes';
import type { EffectId } from '../../data/effects';
import { type GameId, gameIds } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import { getAvailableEffects } from '../../domain/effectFilter';
import { getGameIngredients, getGameRecipes } from '../../domain/gameRecipes';

export const viewIds = ['byIngredient', 'allRecipes'] as const;
export type ViewId = (typeof viewIds)[number];

/** Everything the visitor chose. It lives in the page address, so any search can be shared. */
export interface GuideState {
  game: GameId;
  view: ViewId;
  ingredient: IngredientId;
  effect?: EffectId;
  dishType?: DishTypeId;
  recipeQuery: string;
}

const initialIngredients: Record<GameId, IngredientId> = {
  totk: 'hylian-tomato',
  botw: 'mighty-carp',
};

export const initialState: GuideState = {
  game: 'totk',
  view: 'byIngredient',
  ingredient: initialIngredients.totk,
  recipeQuery: '',
};

/** Changes the game, keeping every choice that also exists in the new one. */
export function switchGame(state: GuideState, game: GameId): GuideState {
  const effects = getAvailableEffects(getGameRecipes(game));

  return {
    ...state,
    game,
    ingredient: findIn(getGameIngredients(game), state.ingredient) ?? initialIngredients[game],
    effect: findIn(effects, state.effect),
  };
}

/** Reads the state from the page address, ignoring anything invalid. */
export function parseGuideState(search: string): GuideState {
  const params = new URLSearchParams(search);
  const game = findIn(gameIds, params.get('game')) ?? initialState.game;

  return {
    game,
    view: findIn(viewIds, params.get('view')) ?? initialState.view,
    ingredient:
      findIn(getGameIngredients(game), params.get('ingredient')) ?? initialIngredients[game],
    effect: findIn(getAvailableEffects(getGameRecipes(game)), params.get('effect')),
    dishType: findIn(dishTypeIds, params.get('type')),
    recipeQuery: params.get('q') ?? '',
  };
}

/** Writes only what differs from the initial state, to keep addresses short. */
export function serializeGuideState(state: GuideState): string {
  const params = new URLSearchParams();

  if (state.game !== initialState.game) params.set('game', state.game);
  if (state.view !== initialState.view) params.set('view', state.view);
  if (state.ingredient !== initialIngredients[state.game]) {
    params.set('ingredient', state.ingredient);
  }
  if (state.effect) params.set('effect', state.effect);
  if (state.dishType) params.set('type', state.dishType);
  if (state.recipeQuery) params.set('q', state.recipeQuery);

  return params.toString();
}

function findIn<T extends string>(options: readonly T[], value?: string | null): T | undefined {
  return options.find((option) => option === value);
}
