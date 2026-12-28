import { useTranslation } from 'react-i18next';
import { Logo } from '../components/icons/Logo';
import { RecipeCard } from '../components/recipe/RecipeCard';
import type { EffectId } from '../data/effects';
import type { GameId } from '../data/games';
import type { IngredientId } from '../data/ingredients';
import { filterByEffect } from '../domain/effectFilter';
import { getGameRecipes } from '../domain/gameRecipes';
import styles from './ComponentPreview.module.css';

interface Example {
  recipeId: string;
  selectedIngredient?: IngredientId;
  chosenEffect?: EffectId;
}

const examples: Record<GameId, Example[]> = {
  totk: [
    { recipeId: 'steamed-tomatoes', selectedIngredient: 'hylian-tomato' },
    { recipeId: 'fish-skewer', selectedIngredient: 'mighty-carp' },
    { recipeId: 'pepper-steak' },
    { recipeId: 'glazed-mushrooms' },
    { recipeId: 'creamy-heart-soup' },
    { recipeId: 'veggie-porridge' },
    { recipeId: 'copious-simmered-fruit', chosenEffect: 'mighty' },
    { recipeId: 'fish-and-mushroom-skewer', chosenEffect: 'mighty' },
    { recipeId: 'fruit-and-mushroom-mix', chosenEffect: 'swimSpeed' },
    { recipeId: 'mushroom-skewer', chosenEffect: 'mighty', selectedIngredient: 'hylian-shroom' },
    { recipeId: 'seafood-curry' },
    { recipeId: 'mighty-elixir' },
    { recipeId: 'dubious-food' },
  ],
  botw: [{ recipeId: 'seafood-paella-botw' }, { recipeId: 'fruitcake' }, { recipeId: 'omelet' }],
};

/** Temporary page with every variation of the card, until the real screens exist. */
export function ComponentPreview() {
  const { t } = useTranslation();

  return (
    <main className={styles.page}>
      <div className={styles.brand}>
        <Logo size={50} />
        <h1>{t('siteName')}</h1>
      </div>
      <ExampleCards game="totk" />
      <ExampleCards game="botw" />
    </main>
  );
}

function ExampleCards({ game }: { game: GameId }) {
  const recipes = getGameRecipes(game);

  return (
    <div className={styles.cards} data-game={game}>
      {examples[game].map(({ recipeId, ...highlights }) => {
        const { chosenEffect } = highlights;
        const candidates = chosenEffect ? filterByEffect(recipes, chosenEffect) : recipes;
        const recipe = candidates.find(({ id }) => id === recipeId);

        return recipe && <RecipeCard key={recipeId} recipe={recipe} game={game} {...highlights} />;
      })}
    </div>
  );
}
