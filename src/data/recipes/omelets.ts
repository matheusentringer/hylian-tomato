import { anyOf, item, type RecipeEntry } from './recipe';

export const omeletsRecipes: RecipeEntry[] = [
  {
    id: 'omelet',
    cookbookNumber: 112,
    slots: [item('bird-egg')],
  },
  {
    id: 'vegetable-omelet',
    cookbookNumber: 113,
    slots: [anyOf('green'), item('bird-egg'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'mushroom-omelet',
    cookbookNumber: 114,
    slots: [anyOf('mushroom'), item('bird-egg'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'cheesy-omelet',
    cookbookNumber: 115,
    onlyIn: 'totk',
    slots: [anyOf('greenOrMushroom'), item('hateno-cheese'), item('bird-egg'), item('rock-salt')],
  },
];
