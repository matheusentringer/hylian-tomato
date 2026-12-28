import { anyOf, differentKindsOf, item, type RecipeEntry } from './recipe';

export const vegetablesAndFruitRecipes: RecipeEntry[] = [
  {
    id: 'steamed-fruit',
    cookbookNumber: 9,
    slots: [anyOf('fruitExceptTomato'), anyOf('green')],
  },
  {
    id: 'steamed-tomatoes',
    cookbookNumber: 10,
    onlyIn: 'totk',
    slots: [item('hylian-tomato'), anyOf('green')],
  },
  {
    id: 'steamed-mushrooms',
    cookbookNumber: 11,
    slots: [anyOf('mushroom'), anyOf('green')],
  },
  {
    id: 'sauteed-peppers',
    cookbookNumber: 14,
    slots: [item('spicy-pepper')],
  },
  {
    id: 'sauteed-nuts',
    cookbookNumber: 15,
    slots: [anyOf('nut')],
  },
  {
    id: 'fried-wild-greens',
    cookbookNumber: 16,
    hasNote: true,
    slots: [anyOf('green')],
  },
  {
    id: 'copious-fried-wild-greens',
    cookbookNumber: 17,
    slots: [differentKindsOf('green', 4)],
  },
  {
    id: 'cooked-stambulb',
    cookbookNumber: 18,
    onlyIn: 'totk',
    slots: [item('stambulb')],
  },
  {
    id: 'buttered-stambulb',
    cookbookNumber: 19,
    onlyIn: 'totk',
    slots: [item('stambulb'), item('goat-butter')],
  },
  {
    id: 'salt-grilled-greens',
    cookbookNumber: 28,
    slots: [anyOf('green'), item('rock-salt')],
  },
  {
    id: 'salt-grilled-mushrooms',
    cookbookNumber: 29,
    slots: [anyOf('mushroom'), item('rock-salt')],
  },
  {
    id: 'herb-saute',
    cookbookNumber: 35,
    slots: [anyOf('green'), item('goron-spice')],
  },
  {
    id: 'fragrant-mushroom-saute',
    cookbookNumber: 36,
    slots: [anyOf('mushroom'), item('goron-spice')],
  },
  {
    id: 'fruit-and-mushroom-mix',
    cookbookNumber: 46,
    slots: [anyOf('fruitExceptTomato'), anyOf('mushroom')],
  },
  {
    id: 'simmered-fruit',
    cookbookNumber: 47,
    hasNote: true,
    slots: [anyOf('fruit')],
  },
  {
    id: 'copious-simmered-fruit',
    cookbookNumber: 48,
    slots: [differentKindsOf('fruit', 4)],
  },
  {
    id: 'simmered-tomato',
    cookbookNumber: 49,
    onlyIn: 'totk',
    slots: [item('hylian-tomato')],
  },
  {
    id: 'glazed-veggies',
    cookbookNumber: 60,
    slots: [anyOf('green'), item('courser-bee-honey')],
  },
  {
    id: 'glazed-mushrooms',
    cookbookNumber: 61,
    slots: [anyOf('mushroom'), item('courser-bee-honey')],
  },
  {
    id: 'cheesy-tomato',
    cookbookNumber: 110,
    onlyIn: 'totk',
    slots: [item('hylian-tomato'), item('hateno-cheese')],
  },
];
