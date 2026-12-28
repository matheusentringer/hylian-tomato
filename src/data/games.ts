export const gameIds = ['botw', 'totk'] as const;

export type GameId = (typeof gameIds)[number];

/** Something that exists in both games unless `onlyIn` says otherwise. */
export interface GameSpecific {
  onlyIn?: GameId;
}

export function isAvailableIn(game: GameId, { onlyIn }: GameSpecific): boolean {
  return onlyIn === undefined || onlyIn === game;
}
