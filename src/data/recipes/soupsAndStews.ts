import { anyOf, item, oneOf, type RecipeEntry } from './recipe';

export const soupsAndStewsRecipes: RecipeEntry[] = [
  {
    id: 'fragrant-seafood-stew',
    cookbookNumber: 39,
    onlyIn: 'totk',
    slots: [anyOf('seafood'), item('stambulb'), item('oil-jar')],
  },
  {
    id: 'fruity-tomato-stew',
    cookbookNumber: 50,
    onlyIn: 'totk',
    slots: [item('hylian-tomato'), item('fresh-milk'), item('rock-salt')],
  },
  {
    id: 'tomato-mushroom-stew',
    cookbookNumber: 51,
    onlyIn: 'totk',
    slots: [item('hylian-tomato'), anyOf('mushroom')],
  },
  {
    id: 'tomato-seafood-soup',
    cookbookNumber: 52,
    onlyIn: 'totk',
    slots: [item('hylian-tomato'), anyOf('seafood')],
  },
  {
    id: 'cream-of-vegetable-soup',
    cookbookNumber: 53,
    slots: [anyOf('greenExceptCarrotAndPumpkin'), item('fresh-milk'), item('rock-salt')],
  },
  {
    id: 'veggie-cream-soup',
    cookbookNumber: 54,
    slots: [anyOf('carrotOrPumpkin'), item('fresh-milk'), item('rock-salt')],
  },
  {
    id: 'cream-of-mushroom-soup',
    cookbookNumber: 55,
    slots: [anyOf('mushroom'), anyOf('green'), item('fresh-milk'), item('rock-salt')],
  },
  {
    id: 'creamy-meat-soup',
    cookbookNumber: 56,
    slots: [
      anyOf('meat'),
      anyOf('greenExceptCarrotAndPumpkin'),
      item('fresh-milk'),
      item('rock-salt'),
    ],
  },
  {
    id: 'creamy-seafood-soup',
    cookbookNumber: 57,
    slots: [
      anyOf('seafood'),
      anyOf('greenExceptCarrotAndPumpkin'),
      item('fresh-milk'),
      item('rock-salt'),
    ],
  },
  {
    id: 'clam-chowder',
    onlyIn: 'botw',
    slots: [
      item('hearty-blueshell-snail'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('fresh-milk'),
    ],
  },
  {
    id: 'snail-chowder',
    cookbookNumber: 58,
    onlyIn: 'totk',
    slots: [
      item('sneaky-river-snail'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('fresh-milk'),
    ],
  },
  {
    id: 'creamy-heart-soup',
    cookbookNumber: 59,
    slots: [anyOf('radish'), item('hydromelon'), item('voltfruit'), item('fresh-milk')],
  },
  {
    id: 'carrot-stew',
    cookbookNumber: 74,
    slots: [anyOf('carrot'), item('tabantha-wheat'), item('goat-butter'), item('fresh-milk')],
  },
  {
    id: 'pumpkin-stew',
    cookbookNumber: 75,
    slots: [anyOf('pumpkin'), item('tabantha-wheat'), item('goat-butter'), item('fresh-milk')],
  },
  {
    id: 'meat-stew',
    cookbookNumber: 76,
    slots: [
      oneOf('raw-meat', 'raw-bird-drumstick'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('fresh-milk'),
    ],
  },
  {
    id: 'prime-meat-stew',
    cookbookNumber: 77,
    slots: [
      oneOf('raw-prime-meat', 'raw-bird-thigh'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('fresh-milk'),
    ],
  },
  {
    id: 'gourmet-meat-stew',
    cookbookNumber: 78,
    slots: [
      oneOf('raw-gourmet-meat', 'raw-whole-bird'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('fresh-milk'),
    ],
  },
];
