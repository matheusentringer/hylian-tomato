import type { EffectId } from '../../data/effects';
import type { GameId } from '../../data/games';
import type { IngredientId } from '../../data/ingredients';
import type { GameRecipe } from '../../domain/gameRecipes';
import { RecipeCard } from './RecipeCard';
import styles from './RecipeGrid.module.css';

interface RecipeGridProps {
  recipes: readonly GameRecipe[];
  game: GameId;
  selectedIngredient?: IngredientId;
  chosenEffect?: EffectId;
}

export function RecipeGrid({ recipes, ...cardProps }: RecipeGridProps) {
  return (
    <div className={styles.grid}>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} {...cardProps} />
      ))}
    </div>
  );
}
