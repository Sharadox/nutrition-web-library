import type { FoodCategory } from "@sharadox/nutrition-web-library/food/type";

/** A recipe eaten each day, and how many of its servings. */
export type ShoppingMeal = { recipe: string; servings: number };

/** One food to buy. */
export type ShoppingItem = {
  food: string;
  /** Total grams over the days, rounded up to a whole gram. */
  grams: number;
  /** The same in the food's usual portions, to one decimal. */
  portions: number;
  /** False when the plan added it: new to buy. */
  usual: boolean;
};

export type ShoppingGroup = { category: FoodCategory; items: readonly ShoppingItem[] };

export type ShoppingList = {
  days: number;
  /** By category (legumes first, condiments last), the largest amounts first. */
  groups: readonly ShoppingGroup[];
  /** The foods the plan added (`usual: false`), so they stand out. */
  additions: readonly string[];
};

export type ShoppingListOptions = {
  /** Buy the optional ingredients too (left out by default). */
  includeOptional?: boolean;
};
