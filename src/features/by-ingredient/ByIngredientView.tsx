import { type ReactNode, useState } from 'react';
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
  const { game, ingredient, effect, onSelectIngredient } = props;

  return (
    <div className={styles.layout}>
      <IngredientPicker game={game} selected={ingredient} onSelect={onSelectIngredient} />
      {/* The key brings the filter back to "All" when the search changes. */}
      <IngredientResults key={`${game} ${ingredient} ${effect}`} {...props} />
    </div>
  );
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
  const [filter, setFilter] = useState<MatchFilter>('all');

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
          <h1 className={`${results.heading} ${results.accent}`}>{names.ingredient(ingredient)}</h1>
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
          onChange={setFilter}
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
