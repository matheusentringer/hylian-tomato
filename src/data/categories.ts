import type { IngredientFamily, IngredientId } from './ingredients';

/** A set of ingredients that a recipe accepts interchangeably, such as "any fish". */
export interface IngredientCategory {
  /** Every ingredient of these families fits... */
  families?: readonly IngredientFamily[];
  /** ...plus these specific ingredients... */
  ingredients?: readonly IngredientId[];
  /** ...but not these. */
  except?: readonly IngredientId[];
}

export const categories = {
  fruit: { families: ['fruit'] },
  fruitExceptApples: { families: ['fruit'], except: ['apple', 'golden-apple'] },
  // With Mighty Bananas, fruit pie becomes Fried Bananas.
  fruitExceptApplesAndBananas: {
    families: ['fruit'],
    except: ['apple', 'golden-apple', 'mighty-bananas'],
  },
  // The game accepts only these as the second fruit of a fruitcake.
  fruitcakeFruit: {
    ingredients: [
      'apple',
      'golden-apple',
      'wildberry',
      'hydromelon',
      'voltfruit',
      'palm-fruit',
      'mighty-bananas',
      'hearty-durian',
    ],
  },
  // With Hylian Tomato, these recipes become a different dish.
  fruitExceptTomato: { families: ['fruit'], except: ['hylian-tomato'] },
  appleOrWildberry: { ingredients: ['apple', 'golden-apple', 'wildberry'] },

  mushroom: { families: ['mushroom'] },

  green: { families: ['radish', 'carrot', 'pumpkin', 'herb', 'flower'] },
  greenExceptPumpkin: { families: ['radish', 'carrot', 'herb', 'flower'] },
  greenExceptCarrotAndPumpkin: { families: ['radish', 'herb', 'flower'] },
  greenOrMushroom: { families: ['radish', 'carrot', 'pumpkin', 'herb', 'flower', 'mushroom'] },
  carrotOrPumpkin: { families: ['carrot', 'pumpkin'] },
  carrot: { families: ['carrot'] },
  pumpkin: { families: ['pumpkin'] },
  radish: { families: ['radish'] },

  meat: { families: ['meat'] },

  fish: { families: ['fish', 'porgy'] },
  fishOrMushroom: { families: ['fish', 'porgy', 'mushroom'] },
  porgy: { families: ['porgy'] },
  crab: { families: ['crab'] },
  crabOrSnail: { families: ['crab', 'snail'] },
  seafood: { families: ['fish', 'porgy', 'crab', 'snail'] },
  seafoodExceptPorgyAndSalmon: { families: ['fish', 'crab', 'snail'], except: ['hearty-salmon'] },

  nut: { families: ['nut'] },
  monsterPart: { families: ['monsterPart'] },
} as const satisfies Record<string, IngredientCategory>;

export type CategoryId = keyof typeof categories;
