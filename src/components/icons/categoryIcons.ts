import type { CategoryId } from '../../data/categories';
import type { IngredientId } from '../../data/ingredients';

/** The ingredient whose icon stands for the whole category. */
export const categoryIcons: Record<CategoryId, IngredientId> = {
  fruit: 'apple',
  fruitExceptApples: 'wildberry',
  fruitExceptTomato: 'apple',
  appleOrWildberry: 'apple',
  mushroom: 'hylian-shroom',
  green: 'hyrule-herb',
  greenExceptPumpkin: 'hyrule-herb',
  greenExceptCarrotAndPumpkin: 'hyrule-herb',
  greenOrMushroom: 'hyrule-herb',
  carrotOrPumpkin: 'swift-carrot',
  carrot: 'swift-carrot',
  pumpkin: 'fortified-pumpkin',
  radish: 'hearty-radish',
  porridgeHerb: 'hyrule-herb',
  meat: 'raw-meat',
  fish: 'hyrule-bass',
  fishOrMushroom: 'hyrule-bass',
  porgy: 'mighty-porgy',
  crab: 'razorclaw-crab',
  crabOrSnail: 'razorclaw-crab',
  seafood: 'hyrule-bass',
  seafoodExceptPorgyAndSalmon: 'hyrule-bass',
  nut: 'acorn',
  monsterPart: 'monster-part',
};
