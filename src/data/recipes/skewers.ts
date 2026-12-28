import { anyOf, differentKindsOf, item, type RecipeEntry } from './recipe';

export const skewersRecipes: RecipeEntry[] = [
  {
    id: 'mushroom-skewer',
    cookbookNumber: 1,
    slots: [anyOf('mushroom')],
  },
  {
    id: 'meat-and-mushroom-skewer',
    cookbookNumber: 2,
    slots: [anyOf('meat'), anyOf('mushroom')],
  },
  {
    id: 'fish-and-mushroom-skewer',
    cookbookNumber: 3,
    slots: [anyOf('fish'), anyOf('mushroom')],
  },
  {
    id: 'meat-skewer',
    cookbookNumber: 4,
    slots: [anyOf('meat')],
  },
  {
    id: 'fish-skewer',
    cookbookNumber: 5,
    slots: [anyOf('fish')],
  },
  {
    id: 'seafood-skewer',
    cookbookNumber: 6,
    hasNote: true,
    slots: [anyOf('crabOrSnail')],
  },
  {
    id: 'copious-meat-skewers',
    cookbookNumber: 7,
    slots: [differentKindsOf('meat', 4)],
  },
  {
    id: 'copious-seafood-skewers',
    cookbookNumber: 8,
    slots: [differentKindsOf('seafood', 4)],
  },
  {
    id: 'copious-mushroom-skewers',
    cookbookNumber: 20,
    slots: [differentKindsOf('mushroom', 4)],
  },
  {
    id: 'spiced-meat-skewer',
    cookbookNumber: 21,
    slots: [item('raw-meat'), item('goron-spice')],
  },
  {
    id: 'prime-spiced-meat-skewer',
    cookbookNumber: 22,
    slots: [item('raw-prime-meat'), item('goron-spice')],
  },
  {
    id: 'gourmet-spiced-meat-skewer',
    cookbookNumber: 23,
    slots: [item('raw-gourmet-meat'), item('goron-spice')],
  },
];
