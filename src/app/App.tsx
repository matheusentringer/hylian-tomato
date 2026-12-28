import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Footer } from '../components/layout/Footer';
import { GameSwitch } from '../components/layout/GameSwitch';
import { Header } from '../components/layout/Header';
import { ViewTabs } from '../components/layout/ViewTabs';
import { SkipLink } from '../components/ui/SkipLink';
import { filterByEffect, getAvailableEffects } from '../domain/effectFilter';
import { getGameRecipes } from '../domain/gameRecipes';
import { AllRecipesView } from '../features/all-recipes/AllRecipesView';
import { ByIngredientView } from '../features/by-ingredient/ByIngredientView';
import { EffectFilter } from '../features/effect-filter/EffectFilter';
import { switchGame } from '../features/guide/guideState';
import { resultsHeadingId } from '../features/guide/ResultsHeading';
import { useGuideState } from '../features/guide/useGuideState';
import styles from './App.module.css';

export function App() {
  const { t } = useTranslation('guide');
  const { state, setState, update } = useGuideState();
  const { game, view, ingredient, effect, dishType, recipeQuery } = state;

  const gameRecipes = useMemo(() => getGameRecipes(game), [game]);
  const availableEffects = useMemo(() => getAvailableEffects(gameRecipes), [gameRecipes]);
  const recipes = useMemo(
    () => (effect ? filterByEffect(gameRecipes, effect) : gameRecipes),
    [gameRecipes, effect],
  );

  const effectFilter = (
    <EffectFilter
      effects={availableEffects}
      value={effect}
      onChange={(newEffect) => update({ effect: newEffect })}
    />
  );

  return (
    <div data-game={game}>
      <SkipLink targetId={resultsHeadingId}>{t('skipToRecipes')}</SkipLink>
      <Header
        gameSwitch={
          <GameSwitch
            game={game}
            onChange={(newGame) => setState((current) => switchGame(current, newGame))}
          />
        }
        navigation={<ViewTabs view={view} onChange={(newView) => update({ view: newView })} />}
      />
      <main className={styles.main}>
        {view === 'byIngredient' ? (
          <ByIngredientView
            game={game}
            recipes={recipes}
            ingredient={ingredient}
            effect={effect}
            effectFilter={effectFilter}
            onSelectIngredient={(newIngredient) => update({ ingredient: newIngredient })}
          />
        ) : (
          <AllRecipesView
            game={game}
            recipes={recipes}
            totalCount={gameRecipes.length}
            query={recipeQuery}
            dishType={dishType}
            effect={effect}
            effectFilter={effectFilter}
            onChangeQuery={(newQuery) => update({ recipeQuery: newQuery })}
            onChangeDishType={(newDishType) => update({ dishType: newDishType })}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
