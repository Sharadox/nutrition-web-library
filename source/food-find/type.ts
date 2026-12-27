import type { Food } from "@sharadox/nutrition-web-library/food/type";

/** Foods as a list or as an index by identifier (see `foodIndex`, faster for many lookups). */
export type FoodLookup<Locale extends string = string> = readonly Food<Locale>[] | ReadonlyMap<string, Food<Locale>>;
