import type { EffectId } from './effects';
import type { GameSpecific } from './games';

/** Closely related ingredients. Categories in recipes are built from families. */
export type IngredientFamily =
  | 'fruit'
  | 'mushroom'
  | 'radish'
  | 'carrot'
  | 'pumpkin'
  | 'herb'
  | 'flower'
  | 'meat'
  | 'porgy'
  | 'fish'
  | 'crab'
  | 'snail'
  | 'pantry'
  | 'nut'
  | 'critter'
  | 'monsterPart';

export interface Ingredient extends GameSpecific {
  family: IngredientFamily;
  /** Ingredients without an effect are neutral: they never cancel the effect of a dish. */
  effect?: EffectId;
}

export const ingredients = {
  apple: { family: 'fruit' },
  'golden-apple': { family: 'fruit', onlyIn: 'totk' },
  wildberry: { family: 'fruit' },
  hydromelon: { family: 'fruit', effect: 'chilly' },
  voltfruit: { family: 'fruit', effect: 'electro' },
  'palm-fruit': { family: 'fruit' },
  'mighty-bananas': { family: 'fruit', effect: 'mighty' },
  'fleet-lotus-seeds': { family: 'fruit', effect: 'hasty' },
  'spicy-pepper': { family: 'fruit', effect: 'spicy' },
  'hylian-tomato': { family: 'fruit', onlyIn: 'totk' },
  'fire-fruit': { family: 'fruit', effect: 'hotWeatherAttack', onlyIn: 'totk' },
  'ice-fruit': { family: 'fruit', effect: 'coldWeatherAttack', onlyIn: 'totk' },
  'shock-fruit': { family: 'fruit', effect: 'stormyWeatherAttack', onlyIn: 'totk' },
  'splash-fruit': { family: 'fruit', effect: 'swimSpeed', onlyIn: 'totk' },
  'hearty-durian': { family: 'fruit', effect: 'hearty', onlyIn: 'botw' },

  'hylian-shroom': { family: 'mushroom' },
  'hearty-truffle': { family: 'mushroom', effect: 'hearty' },
  'big-hearty-truffle': { family: 'mushroom', effect: 'hearty' },
  'endura-shroom': { family: 'mushroom', effect: 'enduring' },
  'stamella-shroom': { family: 'mushroom', effect: 'energizing' },
  chillshroom: { family: 'mushroom', effect: 'chilly' },
  sunshroom: { family: 'mushroom', effect: 'spicy' },
  zapshroom: { family: 'mushroom', effect: 'electro' },
  rushroom: { family: 'mushroom', effect: 'hasty' },
  razorshroom: { family: 'mushroom', effect: 'mighty' },
  ironshroom: { family: 'mushroom', effect: 'tough' },
  'silent-shroom': { family: 'mushroom', effect: 'sneaky' },
  skyshroom: { family: 'mushroom', onlyIn: 'totk' },
  brightcap: { family: 'mushroom', effect: 'bright', onlyIn: 'totk' },

  'hearty-radish': { family: 'radish', effect: 'hearty' },
  'big-hearty-radish': { family: 'radish', effect: 'hearty' },

  'swift-carrot': { family: 'carrot', effect: 'hasty' },
  'endura-carrot': { family: 'carrot', effect: 'enduring' },

  'fortified-pumpkin': { family: 'pumpkin', effect: 'tough' },
  'sun-pumpkin': { family: 'pumpkin', effect: 'sunny', onlyIn: 'totk' },

  'hyrule-herb': { family: 'herb' },
  'cool-safflina': { family: 'herb', effect: 'chilly' },
  'warm-safflina': { family: 'herb', effect: 'spicy' },
  'electric-safflina': { family: 'herb', effect: 'electro' },
  'korok-frond': { family: 'herb', onlyIn: 'totk' },
  stambulb: { family: 'herb', effect: 'energizing', onlyIn: 'totk' },

  'swift-violet': { family: 'flower', effect: 'hasty' },
  'mighty-thistle': { family: 'flower', effect: 'mighty' },
  armoranth: { family: 'flower', effect: 'tough' },
  'blue-nightshade': { family: 'flower', effect: 'sneaky' },
  'silent-princess': { family: 'flower', effect: 'sneaky' },
  sundelion: { family: 'flower', effect: 'sunny', onlyIn: 'totk' },

  'raw-meat': { family: 'meat' },
  'raw-prime-meat': { family: 'meat' },
  'raw-gourmet-meat': { family: 'meat' },
  'raw-bird-drumstick': { family: 'meat' },
  'raw-bird-thigh': { family: 'meat' },
  'raw-whole-bird': { family: 'meat' },

  'mighty-porgy': { family: 'porgy', effect: 'mighty' },
  'armored-porgy': { family: 'porgy', effect: 'tough' },

  'hyrule-bass': { family: 'fish' },
  'hearty-bass': { family: 'fish', effect: 'hearty' },
  'staminoka-bass': { family: 'fish', effect: 'energizing' },
  'hearty-salmon': { family: 'fish', effect: 'hearty' },
  'chillfin-trout': { family: 'fish', effect: 'chilly' },
  'sizzlefin-trout': { family: 'fish', effect: 'spicy' },
  'voltfin-trout': { family: 'fish', effect: 'electro' },
  'stealthfin-trout': { family: 'fish', effect: 'sneaky' },
  'mighty-carp': { family: 'fish', effect: 'mighty' },
  'armored-carp': { family: 'fish', effect: 'tough' },
  'sanke-carp': { family: 'fish' },
  'ancient-arowana': { family: 'fish', onlyIn: 'totk' },
  'glowing-cave-fish': { family: 'fish', effect: 'bright', onlyIn: 'totk' },

  'razorclaw-crab': { family: 'crab', effect: 'mighty' },
  'ironshell-crab': { family: 'crab', effect: 'tough' },
  'bright-eyed-crab': { family: 'crab', effect: 'energizing' },

  'sneaky-river-snail': { family: 'snail', effect: 'sneaky' },
  'hearty-blueshell-snail': { family: 'snail', effect: 'hearty', onlyIn: 'botw' },

  'hylian-rice': { family: 'pantry' },
  'tabantha-wheat': { family: 'pantry' },
  'rock-salt': { family: 'pantry' },
  'goron-spice': { family: 'pantry' },
  'cane-sugar': { family: 'pantry' },
  'goat-butter': { family: 'pantry' },
  'fresh-milk': { family: 'pantry' },
  'bird-egg': { family: 'pantry' },
  'courser-bee-honey': { family: 'pantry', effect: 'energizing' },
  'hateno-cheese': { family: 'pantry', onlyIn: 'totk' },
  'oil-jar': { family: 'pantry', onlyIn: 'totk' },
  'monster-extract': { family: 'pantry' },
  'dark-clump': { family: 'pantry', effect: 'gloomResistance', onlyIn: 'totk' },

  acorn: { family: 'nut' },
  'chickaloo-tree-nut': { family: 'nut' },

  'hearty-lizard': { family: 'critter', effect: 'hearty' },
  'hightail-lizard': { family: 'critter', effect: 'hasty' },
  'fireproof-lizard': { family: 'critter', effect: 'fireproof' },
  'sticky-lizard': { family: 'critter', effect: 'sticky', onlyIn: 'totk' },
  'tireless-frog': { family: 'critter', effect: 'enduring' },
  'hot-footed-frog': { family: 'critter', effect: 'hasty' },
  'sticky-frog': { family: 'critter', effect: 'sticky', onlyIn: 'totk' },
  'restless-cricket': { family: 'critter', effect: 'energizing' },
  'energetic-rhino-beetle': { family: 'critter', effect: 'energizing' },
  'bladed-rhino-beetle': { family: 'critter', effect: 'mighty' },
  'rugged-rhino-beetle': { family: 'critter', effect: 'tough' },
  'sunset-firefly': { family: 'critter', effect: 'sneaky' },
  'deep-firefly': { family: 'critter', effect: 'bright', onlyIn: 'totk' },
  'summerwing-butterfly': { family: 'critter', effect: 'spicy' },
  'winterwing-butterfly': { family: 'critter', effect: 'chilly' },
  'thunderwing-butterfly': { family: 'critter', effect: 'electro' },
  'smotherwing-butterfly': { family: 'critter', effect: 'fireproof' },
  'warm-darner': { family: 'critter', effect: 'spicy' },
  'cold-darner': { family: 'critter', effect: 'chilly' },
  'electric-darner': { family: 'critter', effect: 'electro' },
  fairy: { family: 'critter' },

  'monster-part': { family: 'monsterPart' },
} as const satisfies Record<string, Ingredient>;

export type IngredientId = keyof typeof ingredients;
