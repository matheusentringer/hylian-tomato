import { useTranslation } from 'react-i18next';
import type { EffectId } from '../../data/effects';
import type { GameId } from '../../data/games';

/** Sentences such as "12 recipes in Tears of the Kingdom". */
export function useRecipeCount(gameId: GameId, effectId: EffectId | undefined) {
  const { t } = useTranslation(['guide', 'effects']);
  const game = t(`guide:games.${gameId}`);
  const effect = effectId && t(`effects:${effectId}.description`);

  return {
    describeTotal: (count: number) =>
      effect
        ? t('guide:recipeCountWithEffect', { count, game, effect })
        : t('guide:recipeCount', { count, game }),
    describeFiltered: (shown: number, count: number) =>
      effect
        ? t('guide:filteredCountWithEffect', { shown, count, game, effect })
        : t('guide:filteredCount', { shown, count, game }),
  };
}
