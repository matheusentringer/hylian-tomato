import { anyOf, item, oneOf, type RecipeEntry } from './recipe';

export const riceAndCurryRecipes: RecipeEntry[] = [
  {
    id: 'curry-rice',
    cookbookNumber: 64,
    slots: [item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'vegetable-curry',
    cookbookNumber: 65,
    slots: [anyOf('carrotOrPumpkin'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'meat-curry',
    cookbookNumber: 66,
    slots: [item('raw-meat'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'prime-meat-curry',
    cookbookNumber: 67,
    slots: [item('raw-prime-meat'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'gourmet-meat-curry',
    cookbookNumber: 68,
    slots: [item('raw-gourmet-meat'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'poultry-curry',
    cookbookNumber: 69,
    slots: [item('raw-bird-drumstick'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'prime-poultry-curry',
    cookbookNumber: 70,
    slots: [item('raw-bird-thigh'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'gourmet-poultry-curry',
    cookbookNumber: 71,
    slots: [item('raw-whole-bird'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'seafood-curry',
    cookbookNumber: 72,
    slots: [
      oneOf('mighty-porgy', 'armored-porgy', 'hearty-blueshell-snail'),
      item('hylian-rice'),
      item('goron-spice'),
    ],
  },
  {
    id: 'cheesy-curry',
    cookbookNumber: 73,
    onlyIn: 'totk',
    slots: [item('hateno-cheese'), item('hylian-rice'), item('goron-spice')],
  },
  {
    id: 'vegetable-risotto',
    cookbookNumber: 80,
    slots: [anyOf('carrotOrPumpkin'), item('hylian-rice'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'mushroom-risotto',
    cookbookNumber: 81,
    slots: [anyOf('mushroom'), item('hylian-rice'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'salmon-risotto',
    cookbookNumber: 82,
    slots: [item('hearty-salmon'), item('hylian-rice'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'crab-risotto',
    cookbookNumber: 83,
    slots: [anyOf('crab'), item('hylian-rice'), item('goat-butter'), item('rock-salt')],
  },
  {
    id: 'cheesy-risotto',
    cookbookNumber: 84,
    onlyIn: 'totk',
    slots: [anyOf('fishOrMushroom'), item('hateno-cheese'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'poultry-pilaf',
    cookbookNumber: 85,
    slots: [item('raw-bird-drumstick'), item('bird-egg'), item('hylian-rice'), item('goat-butter')],
  },
  {
    id: 'prime-poultry-pilaf',
    cookbookNumber: 86,
    slots: [item('raw-bird-thigh'), item('bird-egg'), item('hylian-rice'), item('goat-butter')],
  },
  {
    id: 'gourmet-poultry-pilaf',
    cookbookNumber: 87,
    slots: [item('raw-whole-bird'), item('bird-egg'), item('hylian-rice'), item('goat-butter')],
  },
  {
    id: 'seafood-paella-botw',
    onlyIn: 'botw',
    slots: [
      anyOf('porgy'),
      item('hearty-blueshell-snail'),
      item('hylian-rice'),
      item('goat-butter'),
      item('rock-salt'),
    ],
  },
  {
    id: 'seafood-paella-totk',
    cookbookNumber: 88,
    onlyIn: 'totk',
    slots: [
      anyOf('porgy'),
      oneOf('razorclaw-crab', 'ironshell-crab'),
      item('hylian-rice'),
      item('goat-butter'),
      item('rock-salt'),
    ],
  },
  {
    id: 'curry-pilaf',
    cookbookNumber: 89,
    slots: [item('hylian-rice'), item('goat-butter'), item('goron-spice')],
  },
  {
    id: 'fried-egg-and-rice',
    cookbookNumber: 90,
    slots: [item('bird-egg'), item('hylian-rice')],
  },
  {
    id: 'crunchy-fried-rice',
    cookbookNumber: 91,
    onlyIn: 'totk',
    slots: [anyOf('meat'), item('bird-egg'), item('hylian-rice'), item('oil-jar')],
  },
  {
    id: 'seafood-fried-rice',
    cookbookNumber: 92,
    slots: [
      oneOf('mighty-porgy', 'armored-porgy', 'hearty-blueshell-snail'),
      item('hylian-rice'),
      item('rock-salt'),
    ],
  },
  {
    id: 'crab-omelet-with-rice',
    cookbookNumber: 93,
    slots: [anyOf('crab'), item('bird-egg'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'meat-and-rice-bowl',
    cookbookNumber: 94,
    slots: [item('raw-meat'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'prime-meat-and-rice-bowl',
    cookbookNumber: 95,
    slots: [item('raw-prime-meat'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'gourmet-meat-and-rice-bowl',
    cookbookNumber: 96,
    slots: [item('raw-gourmet-meat'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'cheesy-meat-bowl',
    cookbookNumber: 97,
    onlyIn: 'totk',
    slots: [item('raw-meat'), item('hateno-cheese'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'prime-cheesy-meat-bowl',
    cookbookNumber: 98,
    onlyIn: 'totk',
    slots: [item('raw-prime-meat'), item('hateno-cheese'), item('hylian-rice'), item('rock-salt')],
  },
  {
    id: 'gourmet-cheesy-meat-bowl',
    cookbookNumber: 99,
    onlyIn: 'totk',
    slots: [
      item('raw-gourmet-meat'),
      item('hateno-cheese'),
      item('hylian-rice'),
      item('rock-salt'),
    ],
  },
  {
    id: 'veggie-rice-balls',
    cookbookNumber: 100,
    slots: [anyOf('green'), item('hylian-rice')],
  },
  {
    id: 'mushroom-rice-balls',
    cookbookNumber: 101,
    slots: [anyOf('mushroom'), item('hylian-rice')],
  },
  {
    id: 'meaty-rice-balls',
    cookbookNumber: 102,
    slots: [anyOf('meat'), item('hylian-rice')],
  },
  {
    id: 'seafood-rice-balls',
    cookbookNumber: 103,
    slots: [anyOf('seafood'), item('hylian-rice')],
  },
  {
    id: 'veggie-porridge',
    cookbookNumber: 104,
    onlyIn: 'totk',
    hasNote: true,
    slots: [anyOf('porridgeHerb'), item('fresh-milk'), item('hylian-rice')],
  },
];
