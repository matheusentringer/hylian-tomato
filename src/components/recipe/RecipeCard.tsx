import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import type { EffectId } from '../../data/effects';
import type { GameId } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import type { EffectRecipe } from '../../domain/effectFilter';
import { type EffectOutcome, getEffectOutcome } from '../../domain/effectOutcome';
import type { GameRecipe } from '../../domain/gameRecipes';
import type { resources } from '../../i18n/resources';
import { useNames } from '../../i18n/useNames';
import { DishTypeBanner } from './DishTypeBanner';
import { EffectNotice } from './EffectNotice';
import { IngredientSlot } from './IngredientSlot';
import styles from './RecipeCard.module.css';

type NotedRecipeId = keyof (typeof resources)['en']['recipeNotes'];

interface RecipeCardProps {
  recipe: GameRecipe | EffectRecipe;
  game: GameId;
  /** Highlights the slots where this ingredient fits. */
  selectedIngredient?: IngredientId;
  /** The effect the recipe was filtered by, which it can then always give. */
  chosenEffect?: EffectId;
}

/** Memoized because a page can have more than a hundred cards. */
export const RecipeCard = memo(function RecipeCard({
  recipe,
  game,
  selectedIngredient,
  chosenEffect,
}: RecipeCardProps) {
  const { t } = useTranslation(['recipeCard', 'recipeNotes']);
  const names = useNames();
  const outcome: EffectOutcome = chosenEffect
    ? { kind: 'guaranteed', effect: chosenEffect }
    : getEffectOutcome(recipe.slots);
  const oneSourceIsEnough = 'oneSourceIsEnough' in recipe && recipe.oneSourceIsEnough;

  return (
    <article className={styles.card}>
      <DishTypeBanner recipe={recipe} game={game} />
      <div className={styles.body}>
        <h2 className={styles.name}>{names.recipe(recipe.id)}</h2>

        <ul className={styles.slots}>
          {recipe.slots.map((slot, index) => (
            <IngredientSlot
              // biome-ignore lint/suspicious/noArrayIndexKey: the slots of a recipe never move
              key={index}
              slot={slot}
              selectedIngredient={selectedIngredient}
            />
          ))}
        </ul>

        <EffectNotice outcome={outcome} />
        {oneSourceIsEnough && <p className={styles.note}>{t('recipeCard:oneSourceIsEnough')}</p>}
        {recipe.hasNote && (
          <p className={styles.note}>{t(`recipeNotes:${recipe.id as NotedRecipeId}`)}</p>
        )}
      </div>
    </article>
  );
});
