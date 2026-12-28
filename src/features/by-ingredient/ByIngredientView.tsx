import { type ReactNode, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RecipeGrid } from '../../components/recipe/RecipeGrid';
import { FilterChips } from '../../components/ui/FilterChips';
import type { EffectId } from '../../data/effects';
import type { GameId } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import { getConflictingEffect } from '../../domain/effectFilter';
import type { GameRecipe } from '../../domain/gameRecipes';
import { findRecipesWith } from '../../domain/ingredientFilter';
import { useNames } from '../../i18n/useNames';
import { ResultsHeading, resultsHeadingId } from '../guide/ResultsHeading';
import results from '../guide/results.module.css';
import { useRecipeCount } from '../guide/useRecipeCount';
import styles from './ByIngredientView.module.css';
import { IngredientPicker } from './IngredientPicker';

interface ByIngredientViewProps {
  game: GameId;
  /** Already narrowed to the chosen effect. */
  recipes: readonly GameRecipe[];
  ingredient: IngredientId;
  effect: EffectId | undefined;
  effectFilter: ReactNode;
  onSelectIngredient: (ingredient: IngredientId) => void;
}

export function ByIngredientView(props: ByIngredientViewProps) {
  const { game, ingredient, onSelectIngredient } = props;
  const layout = useRef<HTMLDivElement>(null);

  const selectIngredient = (newIngredient: IngredientId) => {
    onSelectIngredient(newIngredient);
    if (layout.current) {
      showResults(layout.current);
    }
  };

  return (
    <div ref={layout} className={styles.layout}>
      <IngredientPicker game={game} selected={ingredient} onSelect={selectIngredient} />
      <IngredientResults {...props} />
    </div>
  );
}

/** Brings the new results into view, wherever the page was. */
function showResults(layout: HTMLElement) {
  const heading = document.getElementById(resultsHeadingId);
  if (!heading) return;

  const isAboveScreen = heading.getBoundingClientRect().top < 0;
  if (isSingleColumn(layout)) {
    heading.focus({ preventScroll: true });
    heading.scrollIntoView();
  } else if (isAboveScreen) {
    // The menu stays on screen, so it also keeps the focus.
    heading.scrollIntoView();
  }
}

/** On narrow screens the results are below the list, out of sight. */
function isSingleColumn(layout: HTMLElement): boolean {
  return getComputedStyle(layout).gridTemplateColumns.split(' ').length === 1;
}

const matchFilters = ['all', 'needsItem', 'acceptsByCategory'] as const;
type MatchFilter = (typeof matchFilters)[number];

function IngredientResults({
  game,
  recipes,
  ingredient,
  effect,
  effectFilter,
}: ByIngredientViewProps) {
  const { t } = useTranslation(['guide', 'effects']);
  const names = useNames();
  const { describeTotal } = useRecipeCount(game, effect);

  // The filter goes back to "All" when the search changes.
  const search = `${game} ${ingredient} ${effect}`;
  const [chosen, setChosen] = useState<{ search: string; filter: MatchFilter }>();
  const filter = chosen?.search === search ? chosen.filter : 'all';

  const conflictingEffect = effect && getConflictingEffect(ingredient, effect);
  const { needsItem, acceptsByCategory } = findRecipesWith(
    conflictingEffect ? [] : recipes,
    ingredient,
  );
  const matches = { all: [...needsItem, ...acceptsByCategory], needsItem, acceptsByCategory };
  const total = matches.all.length;
  const shown = matches[filter];

  return (
    <section className={results.results}>
      <div className={results.toolbar}>
        <div>
          <ResultsHeading accent>{names.ingredient(ingredient)}</ResultsHeading>
          <p className={results.summary} aria-live="polite">
            {total === 0 ? t('guide:noRecipeWithEffect') : describeTotal(total)}
          </p>
        </div>
        <FilterChips
          label={t('guide:filterResults')}
          options={matchFilters.map((value) => ({
            value,
            label: t(`guide:matches.${value}`, { count: matches[value].length }),
          }))}
          value={filter}
          onChange={(newFilter) => setChosen({ search, filter: newFilter })}
        />
      </div>

      {effectFilter}

      {shown.length === 0 && (
        <p className={results.empty}>
          {conflictingEffect
            ? t('guide:effectConflict', {
                ingredient: names.ingredient(ingredient),
                effect: t(`effects:${conflictingEffect}.description`),
              })
            : t('guide:noRecipeFound')}
        </p>
      )}
      <RecipeGrid
        recipes={shown}
        game={game}
        selectedIngredient={ingredient}
        chosenEffect={effect}
      />
    </section>
  );
}
