import { anyOf, item, type RecipeEntry, unlisted } from './recipe';

export const odditiesRecipes: RecipeEntry[] = [
  {
    id: 'monster-stew',
    cookbookNumber: 135,
    slots: [item('monster-extract'), anyOf('meat'), anyOf('seafood')],
  },
  {
    id: 'monster-soup',
    cookbookNumber: 136,
    slots: [
      item('monster-extract'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('fresh-milk'),
    ],
  },
  {
    id: 'monster-curry',
    cookbookNumber: 137,
    slots: [item('monster-extract'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'monster-rice-balls',
    cookbookNumber: 138,
    slots: [item('monster-extract'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'monster-cake',
    cookbookNumber: 139,
    slots: [
      item('monster-extract'),
      item('tabantha-wheat'),
      item('goat-butter'),
      item('cane-sugar'),
    ],
  },
  {
    id: 'dark-stew',
    cookbookNumber: 140,
    onlyIn: 'totk',
    slots: [item('dark-clump'), anyOf('meat'), anyOf('seafood')],
  },
  {
    id: 'dark-soup',
    cookbookNumber: 141,
    onlyIn: 'totk',
    slots: [item('dark-clump'), item('tabantha-wheat'), item('goat-butter'), item('fresh-milk')],
  },
  {
    id: 'dark-curry',
    cookbookNumber: 142,
    onlyIn: 'totk',
    slots: [item('dark-clump'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'dark-rice-ball',
    cookbookNumber: 143,
    onlyIn: 'totk',
    slots: [item('dark-clump'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'dark-cake',
    cookbookNumber: 144,
    onlyIn: 'totk',
    slots: [item('dark-clump'), item('tabantha-wheat'), item('goat-butter'), item('cane-sugar')],
  },
  {
    id: 'dubious-food',
    cookbookNumber: 145,
    slots: [unlisted('failedMix')],
  },
  {
    id: 'rock-hard-food',
    cookbookNumber: 146,
    slots: [unlisted('inedibleMaterial')],
  },
];
