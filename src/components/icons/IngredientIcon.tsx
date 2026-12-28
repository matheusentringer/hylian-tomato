import type { IngredientFamily, IngredientId } from '../../data/ingredients';
import { getIngredient } from '../../domain/gameRecipes';
import { GameIcon } from './GameIcon';
import { getIngredientIconUrl } from './gameIcons';
import { ingredientLinePaths } from './linePaths';

type LineShape = keyof typeof ingredientLinePaths;

const shapeByFamily: Record<IngredientFamily, LineShape> = {
  fruit: 'fruit',
  mushroom: 'mushroom',
  radish: 'root',
  carrot: 'root',
  pumpkin: 'pumpkin',
  herb: 'leaf',
  flower: 'leaf',
  meat: 'meat',
  porgy: 'fish',
  fish: 'fish',
  crab: 'crab',
  snail: 'snail',
  pantry: 'jar',
  nut: 'nut',
  critter: 'bug',
  monsterPart: 'monsterPart',
};

/** Ingredients that look different from the rest of their family. */
const shapeByIngredient: Partial<Record<IngredientId, LineShape>> = {
  'hylian-rice': 'grain',
  'tabantha-wheat': 'grain',
  'bird-egg': 'egg',
  'goat-butter': 'block',
  'hateno-cheese': 'block',
  'rock-salt': 'block',
  'dark-clump': 'block',
  'summerwing-butterfly': 'wing',
  'winterwing-butterfly': 'wing',
  'thunderwing-butterfly': 'wing',
  'smotherwing-butterfly': 'wing',
  'warm-darner': 'wing',
  'cold-darner': 'wing',
  'electric-darner': 'wing',
  fairy: 'wing',
};

interface IngredientIconProps {
  ingredient: IngredientId;
  size: number;
}

export function IngredientIcon({ ingredient, size }: IngredientIconProps) {
  const shape = shapeByIngredient[ingredient] ?? shapeByFamily[getIngredient(ingredient).family];

  return (
    <GameIcon
      imageUrl={getIngredientIconUrl(ingredient)}
      linePath={ingredientLinePaths[shape]}
      size={size}
    />
  );
}
