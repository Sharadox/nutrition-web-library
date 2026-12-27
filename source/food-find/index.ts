import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { FoodLookup } from "@sharadox/nutrition-web-library/food-find/type";

/**
 * Indexes foods by identifier, refusing two foods with the same one.
 *
 * @example
 * const index = foodIndex(foods);
 * findFood(index, "tofu");
 */
export function foodIndex<Locale extends string>(foods: readonly Food<Locale>[]): ReadonlyMap<string, Food<Locale>> {
  const index = new Map<string, Food<Locale>>();
  for (const food of foods) {
    if (index.has(food.identifier)) throw new Error(`Two foods share the identifier "${food.identifier}".`);
    index.set(food.identifier, food);
  }
  return index;
}

/**
 * Finds a food by its identifier, throwing a clear error when it isn't there.
 *
 * @param user Who asks, for the error ("The recipe \"stew\""), when known.
 * @example
 * findFood(foods, "tofu"); // the tofu
 * findFood(foods, "seitan", 'The recipe "stew"'); // throws: The recipe "stew" uses the unknown food "seitan".
 */
export function findFood<Locale extends string>(
  foods: FoodLookup<Locale>,
  identifier: string,
  user?: string,
): Food<Locale> {
  const food = "get" in foods ? foods.get(identifier) : foods.find((candidate) => candidate.identifier === identifier);
  if (food === undefined) {
    throw new Error(
      user === undefined ? `Unknown food "${identifier}".` : `${user} uses the unknown food "${identifier}".`,
    );
  }
  return food;
}
