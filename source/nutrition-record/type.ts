/** What was eaten at one meal slot. */
export type MealRecord = {
  /** The recipe chosen (Easy or Special). */
  recipe: string;
  /** Servings eaten (1 by default). */
  servings: number;
  done: boolean;
};

/** One day's eating (`yyyy-mm-dd`, local): meals by slot, habits done, water. */
export type NutritionDay = {
  date: string;
  meals: Readonly<Record<string, MealRecord>>;
  habits: Readonly<Record<string, boolean>>;
  /** Extra foods eaten outside the plan, by food identifier, in grams. */
  extras?: Readonly<Record<string, number>>;
  waterLiters?: number;
};
