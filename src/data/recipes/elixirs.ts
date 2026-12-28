import { anyOf, item, oneOf, type RecipeEntry } from './recipe';

export const elixirsRecipes: RecipeEntry[] = [
  {
    id: 'energizing-elixir',
    cookbookNumber: 215,
    slots: [oneOf('restless-cricket', 'energetic-rhino-beetle'), anyOf('monsterPart')],
  },
  {
    id: 'hasty-elixir',
    cookbookNumber: 216,
    slots: [oneOf('hightail-lizard', 'hot-footed-frog'), anyOf('monsterPart')],
  },
  {
    id: 'spicy-elixir',
    cookbookNumber: 217,
    slots: [oneOf('summerwing-butterfly', 'warm-darner'), anyOf('monsterPart')],
  },
  {
    id: 'chilly-elixir',
    cookbookNumber: 218,
    slots: [oneOf('winterwing-butterfly', 'cold-darner'), anyOf('monsterPart')],
  },
  {
    id: 'electro-elixir',
    cookbookNumber: 219,
    slots: [oneOf('thunderwing-butterfly', 'electric-darner'), anyOf('monsterPart')],
  },
  {
    id: 'fireproof-elixir',
    cookbookNumber: 220,
    slots: [oneOf('fireproof-lizard', 'smotherwing-butterfly'), anyOf('monsterPart')],
  },
  {
    id: 'mighty-elixir',
    cookbookNumber: 221,
    slots: [item('bladed-rhino-beetle'), anyOf('monsterPart')],
  },
  {
    id: 'tough-elixir',
    cookbookNumber: 222,
    slots: [item('rugged-rhino-beetle'), anyOf('monsterPart')],
  },
  {
    id: 'sneaky-elixir',
    cookbookNumber: 223,
    slots: [item('sunset-firefly'), anyOf('monsterPart')],
  },
  {
    id: 'sticky-elixir',
    cookbookNumber: 224,
    onlyIn: 'totk',
    slots: [oneOf('sticky-lizard', 'sticky-frog'), anyOf('monsterPart')],
  },
  {
    id: 'bright-elixir',
    cookbookNumber: 225,
    onlyIn: 'totk',
    slots: [item('deep-firefly'), anyOf('monsterPart')],
  },
  {
    id: 'enduring-elixir',
    cookbookNumber: 226,
    slots: [item('tireless-frog'), anyOf('monsterPart')],
  },
  {
    id: 'hearty-elixir',
    cookbookNumber: 227,
    slots: [item('hearty-lizard'), anyOf('monsterPart')],
  },
  {
    id: 'fairy-tonic',
    cookbookNumber: 228,
    slots: [item('fairy')],
  },
];
