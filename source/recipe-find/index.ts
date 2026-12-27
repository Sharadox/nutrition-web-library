import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Finds a recipe by its identifier, throwing a clear error when it isn't there.
 *
 * @param user Who asks, for the error ("The meal slot \"lunch\""), when known.
 * @example
 * findRecipe(recipes, "tofu-rice-bowl");
 */
export function findRecipe<Locale extends string>(
  recipes: readonly Recipe<Locale>[],
  identifier: string,
  user?: string,
): Recipe<Locale> {
  const recipe = recipes.find((candidate) => candidate.identifier === identifier);
  if (recipe === undefined) {
    throw new Error(
      user === undefined ? `Unknown recipe "${identifier}".` : `${user} names the unknown recipe "${identifier}".`,
    );
  }
  return recipe;
}
