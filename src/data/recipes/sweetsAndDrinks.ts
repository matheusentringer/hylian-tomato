import { anyOf, item, oneOf, type RecipeEntry } from './recipe';

export const sweetsAndDrinksRecipes: RecipeEntry[] = [
  {
    id: 'hot-buttered-apple',
    cookbookNumber: 116,
    slots: [oneOf('apple', 'golden-apple'), item('goat-butter')],
  },
  {
    id: 'honeyed-fruits',
    cookbookNumber: 117,
    slots: [anyOf('fruitExceptApples'), item('courser-bee-honey')],
  },
  {
    id: 'honeyed-apple',
    cookbookNumber: 118,
    slots: [oneOf('apple', 'golden-apple'), item('courser-bee-honey')],
  },
  {
    id: 'honey-candy',
    cookbookNumber: 119,
    slots: [item('courser-bee-honey')],
  },
  {
    id: 'fried-bananas',
    cookbookNumber: 120,
    slots: [item('mighty-bananas'), item('tabantha-wheat'), item('cane-sugar')],
  },
  {
    id: 'egg-pudding',
    cookbookNumber: 121,
    slots: [item('bird-egg'), item('fresh-milk'), item('cane-sugar')],
  },
  {
    id: 'plain-crepe',
    cookbookNumber: 122,
    slots: [item('tabantha-wheat'), item('bird-egg'), item('fresh-milk'), item('cane-sugar')],
  },
  {
    id: 'wildberry-crepe',
    cookbookNumber: 123,
    slots: [
      item('wildberry'),
      item('tabantha-wheat'),
      item('bird-egg'),
      item('fresh-milk'),
      item('cane-sugar'),
    ],
  },
  {
    id: 'honey-crepe',
    cookbookNumber: 124,
    slots: [
      item('courser-bee-honey'),
      item('tabantha-wheat'),
      item('bird-egg'),
      item('fresh-milk'),
      item('cane-sugar'),
    ],
  },
  {
    id: 'nutcake',
    cookbookNumber: 125,
    slots: [anyOf('nut'), item('tabantha-wheat'), item('goat-butter'), item('cane-sugar')],
  },
  {
    id: 'fruitcake',
    cookbookNumber: 126,
    hasNote: true,
    slots: [
      anyOf('appleOrWildberry'),
      anyOf('fruitcakeFruit'),
      item('tabantha-wheat'),
      item('cane-sugar'),
    ],
  },
  {
    id: 'carrot-cake',
    cookbookNumber: 127,
    slots: [anyOf('carrot'), item('tabantha-wheat'), item('goat-butter'), item('cane-sugar')],
  },
  {
    id: 'pumpkin-pie',
    cookbookNumber: 128,
    slots: [anyOf('pumpkin'), item('tabantha-wheat'), item('goat-butter'), item('cane-sugar')],
  },
  {
    id: 'cheesecake',
    cookbookNumber: 129,
    onlyIn: 'totk',
    slots: [item('hateno-cheese'), item('tabantha-wheat'), item('cane-sugar')],
  },
  {
    id: 'fruit-pie',
    cookbookNumber: 130,
    slots: [
      anyOf('fruitExceptApplesAndBananas'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('cane-sugar'),
    ],
  },
  {
    id: 'apple-pie',
    cookbookNumber: 131,
    slots: [
      oneOf('apple', 'golden-apple'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('cane-sugar'),
    ],
  },
  {
    id: 'egg-tart',
    cookbookNumber: 132,
    slots: [item('bird-egg'), item('tabantha-wheat'), item('goat-butter'), item('cane-sugar')],
  },
  {
    id: 'warm-milk',
    onlyIn: 'botw',
    slots: [item('fresh-milk')],
  },
  {
    // The same drink, renamed in Tears of the Kingdom.
    id: 'milk',
    cookbookNumber: 133,
    onlyIn: 'totk',
    slots: [item('fresh-milk')],
  },
  {
    id: 'noble-pursuit',
    cookbookNumber: 134,
    onlyIn: 'totk',
    slots: [item('hydromelon'), item('palm-fruit'), item('voltfruit'), item('rock-salt')],
  },
];
