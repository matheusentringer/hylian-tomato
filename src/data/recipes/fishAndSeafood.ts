import { anyOf, item, type RecipeEntry } from './recipe';

export const fishAndSeafoodRecipes: RecipeEntry[] = [
  {
    id: 'steamed-fish',
    cookbookNumber: 13,
    slots: [anyOf('fish'), anyOf('green')],
  },
  {
    id: 'crab-stir-fry',
    cookbookNumber: 24,
    slots: [anyOf('crab'), item('goron-spice')],
  },
  {
    id: 'salt-grilled-fish',
    cookbookNumber: 33,
    slots: [anyOf('fish'), item('rock-salt')],
  },
  {
    id: 'salt-grilled-crab',
    cookbookNumber: 34,
    slots: [anyOf('crab'), item('rock-salt')],
  },
  {
    id: 'pepper-seafood',
    cookbookNumber: 38,
    slots: [anyOf('seafood'), item('spicy-pepper')],
  },
  {
    id: 'seafood-meuniere',
    cookbookNumber: 43,
    slots: [anyOf('seafoodExceptPorgyAndSalmon'), item('tabantha-wheat'), item('goat-butter')],
  },
  {
    id: 'porgy-meuniere',
    cookbookNumber: 44,
    slots: [anyOf('porgy'), item('tabantha-wheat'), item('goat-butter')],
  },
  {
    id: 'salmon-meuniere',
    cookbookNumber: 45,
    slots: [item('hearty-salmon'), item('tabantha-wheat'), item('goat-butter')],
  },
  {
    id: 'glazed-seafood',
    cookbookNumber: 63,
    slots: [anyOf('seafood'), item('courser-bee-honey')],
  },
  {
    id: 'cheesy-baked-fish',
    cookbookNumber: 111,
    onlyIn: 'totk',
    slots: [anyOf('seafood'), item('hateno-cheese')],
  },
];
