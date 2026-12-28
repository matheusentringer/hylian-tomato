import { anyOf, item, oneOf, type RecipeEntry } from './recipe';

export const meatRecipes: RecipeEntry[] = [
  {
    id: 'steamed-meat',
    cookbookNumber: 12,
    slots: [anyOf('meat'), anyOf('greenExceptPumpkin')],
  },
  {
    id: 'meat-and-seafood-fry',
    cookbookNumber: 25,
    slots: [oneOf('raw-meat', 'raw-bird-drumstick'), anyOf('seafood')],
  },
  {
    id: 'prime-meat-and-seafood-fry',
    cookbookNumber: 26,
    slots: [oneOf('raw-prime-meat', 'raw-bird-thigh'), anyOf('seafood')],
  },
  {
    id: 'gourmet-meat-and-seafood-fry',
    cookbookNumber: 27,
    slots: [oneOf('raw-gourmet-meat', 'raw-whole-bird'), anyOf('seafood')],
  },
  {
    id: 'salt-grilled-meat',
    cookbookNumber: 30,
    slots: [oneOf('raw-meat', 'raw-bird-drumstick'), item('rock-salt')],
  },
  {
    id: 'salt-grilled-prime-meat',
    cookbookNumber: 31,
    slots: [oneOf('raw-prime-meat', 'raw-bird-thigh'), item('rock-salt')],
  },
  {
    id: 'salt-grilled-gourmet-meat',
    cookbookNumber: 32,
    slots: [oneOf('raw-gourmet-meat', 'raw-whole-bird'), item('rock-salt')],
  },
  {
    id: 'pepper-steak',
    cookbookNumber: 37,
    slots: [anyOf('meat'), item('spicy-pepper')],
  },
  {
    id: 'deep-fried-drumstick',
    cookbookNumber: 40,
    onlyIn: 'totk',
    slots: [item('raw-bird-drumstick'), item('oil-jar')],
  },
  {
    id: 'deep-fried-thigh',
    cookbookNumber: 41,
    onlyIn: 'totk',
    slots: [item('raw-bird-thigh'), item('oil-jar')],
  },
  {
    id: 'deep-fried-bird-roast',
    cookbookNumber: 42,
    onlyIn: 'totk',
    slots: [item('raw-whole-bird'), item('oil-jar')],
  },
  {
    id: 'glazed-meat',
    cookbookNumber: 62,
    slots: [anyOf('meat'), item('courser-bee-honey')],
  },
  {
    id: 'meat-stuffed-pumpkin',
    cookbookNumber: 79,
    slots: [anyOf('pumpkin'), anyOf('meat')],
  },
];
