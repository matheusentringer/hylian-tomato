import type { IngredientFamily } from './ingredients';

/** Sections of the ingredient list, in display order. */
export const ingredientGroups = [
  { id: 'fruit', families: ['fruit'] },
  { id: 'mushrooms', families: ['mushroom'] },
  { id: 'greensHerbsAndFlowers', families: ['radish', 'carrot', 'pumpkin', 'herb', 'flower'] },
  { id: 'meat', families: ['meat'] },
  { id: 'fish', families: ['fish', 'porgy'] },
  { id: 'crabsAndSnails', families: ['crab', 'snail'] },
  { id: 'pantry', families: ['pantry'] },
  { id: 'nuts', families: ['nut'] },
  { id: 'critters', families: ['critter'] },
  { id: 'monsterParts', families: ['monsterPart'] },
] as const satisfies readonly { id: string; families: readonly IngredientFamily[] }[];

export type IngredientGroupId = (typeof ingredientGroups)[number]['id'];
