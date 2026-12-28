import type { DishTypeId } from '../../data/dishTypes';
import { GameIcon } from './GameIcon';
import { getRecipeIconUrl } from './gameIcons';
import { dishTypeLinePaths } from './linePaths';

interface RecipeIconProps {
  recipeId: string;
  /** Chooses the line drawing shown when the dish has no image. */
  dishType: DishTypeId;
  size: number;
}

export function RecipeIcon({ recipeId, dishType, size }: RecipeIconProps) {
  return (
    <GameIcon
      imageUrl={getRecipeIconUrl(recipeId)}
      linePath={dishTypeLinePaths[dishType]}
      size={size}
      strokeWidth={1.1}
    />
  );
}
