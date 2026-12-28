/** Kinds of dish, in the order the filters show them. */
export const dishTypeIds = [
  'skewers',
  'meat',
  'fishAndSeafood',
  'vegetablesAndFruit',
  'soupsAndStews',
  'riceAndCurry',
  'breadsAndPies',
  'omelets',
  'sweetsAndDrinks',
  'oddities',
  'elixirs',
] as const;

export type DishTypeId = (typeof dishTypeIds)[number];
