import { anyOf, item, type RecipeEntry } from './recipe';

export const breadsAndPiesRecipes: RecipeEntry[] = [
  {
    id: 'wheat-bread',
    cookbookNumber: 105,
    slots: [item('tabantha-wheat'), item('rock-salt')],
  },
  {
    id: 'melty-cheesy-bread',
    cookbookNumber: 106,
    onlyIn: 'totk',
    slots: [item('tabantha-wheat'), item('hateno-cheese')],
  },
  {
    id: 'hylian-tomato-pizza',
    cookbookNumber: 107,
    onlyIn: 'totk',
    slots: [item('tabantha-wheat'), item('hylian-tomato'), item('hateno-cheese')],
  },
  {
    id: 'meat-pie',
    cookbookNumber: 108,
    slots: [anyOf('meat'), item('tabantha-wheat'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'fish-pie',
    cookbookNumber: 109,
    slots: [anyOf('seafood'), item('tabantha-wheat'), item('goat-butter'), item('rock-salt')],
  },
];
