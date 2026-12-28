export function findRecipe<R extends { id: string }>(recipes: readonly R[], id: string): R {
  const recipe = recipes.find((candidate) => candidate.id === id);

  if (!recipe) {
    throw new Error(`Recipe not found: ${id}`);
  }
  return recipe;
}
