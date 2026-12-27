/** One slot of a day's plan: the recipe to eat and whether it is done. */
export type PlannedMeal = {
  slot: string;
  recipe: string;
  servings: number;
  done: boolean;
  /** True when the record chose it; false when it is the slot's default. */
  chosen: boolean;
};
