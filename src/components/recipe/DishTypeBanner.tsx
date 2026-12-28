import { useTranslation } from 'react-i18next';
import type { GameId } from '../../data/games';
import type { GameRecipe } from '../../domain/gameRecipes';
import { RecipeIcon } from '../icons/RecipeIcon';
import styles from './DishTypeBanner.module.css';

interface DishTypeBannerProps {
  recipe: GameRecipe;
  game: GameId;
}

export function DishTypeBanner({ recipe, game }: DishTypeBannerProps) {
  const { id, dishType, cookbookNumber } = recipe;
  const { t } = useTranslation(['recipeCard', 'dishTypes']);
  // Only Tears of the Kingdom has a recipe book.
  const showsNumber = game === 'totk' && cookbookNumber !== undefined;

  return (
    <div className={styles.banner} data-dish-type={dishType}>
      <RecipeIcon recipeId={id} dishType={dishType} size={60} />
      <div className={styles.text}>
        {showsNumber && (
          <p className={styles.number}>
            {t('recipeCard:cookbookNumber', { number: cookbookNumber })}
          </p>
        )}
        <p className={styles.type}>{t(`dishTypes:${dishType}`)}</p>
      </div>
    </div>
  );
}
