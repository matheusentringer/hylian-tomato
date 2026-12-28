import { type ReactNode, useDeferredValue, useId } from 'react';
import { useTranslation } from 'react-i18next';
import { RecipeGrid } from '../../components/recipe/RecipeGrid';
import { FilterChips } from '../../components/ui/FilterChips';
import { SearchField } from '../../components/ui/SearchField';
import { type DishTypeId, dishTypeIds } from '../../data/dishTypes';
import type { EffectId } from '../../data/effects';
import type { GameId } from '../../data/games';
import type { GameRecipe } from '../../domain/gameRecipes';
import { searchRecipes } from '../../domain/search';
import { useNames } from '../../i18n/useNames';
import { ResultsHeading } from '../guide/ResultsHeading';
import results from '../guide/results.module.css';
import { useRecipeCount } from '../guide/useRecipeCount';
import styles from './AllRecipesView.module.css';

interface AllRecipesViewProps {
  game: GameId;
  /** Already narrowed to the chosen effect. */
  recipes: readonly GameRecipe[];
  /** How many recipes the game has, with or without the effect. */
  totalCount: number;
  query: string;
  dishType: DishTypeId | undefined;
  effect: EffectId | undefined;
  effectFilter: ReactNode;
  onChangeQuery: (query: string) => void;
  onChangeDishType: (dishType: DishTypeId | undefined) => void;
}

export function AllRecipesView({
  game,
  recipes,
  totalCount,
  query,
  dishType,
  effect,
  effectFilter,
  onChangeQuery,
  onChangeDishType,
}: AllRecipesViewProps) {
  const { t } = useTranslation(['guide', 'dishTypes']);
  const names = useNames();
  const { describeTotal, describeFiltered } = useRecipeCount(game, effect);
  const searchId = useId();
  // Typing stays smooth while the cards update a moment later.
  const deferredQuery = useDeferredValue(query);

  const ofChosenType = recipes.filter((recipe) => !dishType || recipe.dishType === dishType);
  const shown = searchRecipes(ofChosenType, deferredQuery, names);

  return (
    <section className={results.results}>
      <div className={results.toolbar}>
        <div>
          <ResultsHeading>{t('guide:uniqueRecipes')}</ResultsHeading>
          <p className={results.summary} aria-live="polite">
            {shown.length === totalCount
              ? describeTotal(totalCount)
              : describeFiltered(shown.length, totalCount)}
          </p>
        </div>
        <div className={styles.search}>
          <label htmlFor={searchId}>{t('guide:recipeSearch')}</label>
          <SearchField
            id={searchId}
            value={query}
            placeholder={t('guide:recipeSearchPlaceholder')}
            onChange={onChangeQuery}
          />
        </div>
      </div>

      <FilterChips
        label={t('guide:dishType')}
        options={[
          { value: undefined, label: t('guide:allDishTypes') },
          ...dishTypeIds.map((id) => ({ value: id, label: t(`dishTypes:${id}`) })),
        ]}
        value={dishType}
        onChange={onChangeDishType}
      />

      {effectFilter}

      {shown.length === 0 && <p className={results.empty}>{t('guide:noRecipeFound')}</p>}
      <RecipeGrid recipes={shown} game={game} chosenEffect={effect} />
    </section>
  );
}
