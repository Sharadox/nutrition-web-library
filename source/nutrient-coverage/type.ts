import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { NutrientName } from "@sharadox/nutrition-web-library/nutrient/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/** The recipes and foods a record's meals and extras name. */
export type NutritionContext<Locale extends string = string> = {
  recipes: readonly Recipe<Locale>[];
  foods: readonly Food<Locale>[];
};

/** Under the minimum, between the minimum and the maximum, or over the maximum. */
export type CoverageState = "below" | "within" | "above";

/** One nutrient's amount against its target. */
export type NutrientCoverage = {
  nutrient: NutrientName;
  amount: number;
  minimum?: number;
  maximum?: number;
  /** The amount as a share of the minimum (or of the maximum when there is only a maximum): 1 is 100%. */
  share: number;
  state: CoverageState;
  source: string;
  hardFromFood?: boolean;
};

/** A week's average coverage (weeks start on Monday). */
export type WeekCoverage = {
  /** The week's Monday, `yyyy-mm-dd`. */
  weekStart: string;
  /** Days recorded in the week (the average's divisor). */
  days: number;
  coverage: readonly NutrientCoverage[];
};

/** Meal slots done out of the plan's slots. */
export type MealsDone = { done: number; total: number };
