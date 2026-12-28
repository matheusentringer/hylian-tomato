import type { DishTypeId } from '../dishTypes';
import { breadsAndPiesRecipes } from './breadsAndPies';
import { elixirsRecipes } from './elixirs';
import { fishAndSeafoodRecipes } from './fishAndSeafood';
import { meatRecipes } from './meat';
import { odditiesRecipes } from './oddities';
import { omeletsRecipes } from './omelets';
import type { Recipe, RecipeEntry } from './recipe';
import { riceAndCurryRecipes } from './riceAndCurry';
import { skewersRecipes } from './skewers';
import { soupsAndStewsRecipes } from './soupsAndStews';
import { sweetsAndDrinksRecipes } from './sweetsAndDrinks';
import { vegetablesAndFruitRecipes } from './vegetablesAndFruit';

function ofType(dishType: DishTypeId, entries: RecipeEntry[]): Recipe[] {
  return entries.map((entry) => ({ ...entry, dishType }));
}

/** Every unique recipe of both games. */
export const recipes: readonly Recipe[] = [
  ...ofType('skewers', skewersRecipes),
  ...ofType('meat', meatRecipes),
  ...ofType('fishAndSeafood', fishAndSeafoodRecipes),
  ...ofType('vegetablesAndFruit', vegetablesAndFruitRecipes),
  ...ofType('soupsAndStews', soupsAndStewsRecipes),
  ...ofType('riceAndCurry', riceAndCurryRecipes),
  ...ofType('breadsAndPies', breadsAndPiesRecipes),
  ...ofType('omelets', omeletsRecipes),
  ...ofType('sweetsAndDrinks', sweetsAndDrinksRecipes),
  ...ofType('oddities', odditiesRecipes),
  ...ofType('elixirs', elixirsRecipes),
];
