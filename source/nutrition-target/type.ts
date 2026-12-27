import type { NutrientName } from "@sharadox/nutrition-web-library/nutrient/type";

/** The person the targets are for. Entered by them; never stored readable. */
export type NutritionProfile = {
  /** `yyyy-mm-dd`. */
  birthDate: string;
  sex: "male" | "female";
  heightCentimeters: number;
  weightKilograms: number;
  /** Daily life apart from training: 1.2 sedentary … 1.9 very active (the activity factor). */
  activityFactor: number;
  /** Average kilocalories a day spent training (the program's sessions and runs). */
  trainingKilocalories: number;
  goal: "maintain" | "gain-slowly" | "lose-slowly";
  /** Grams of protein per kilogram of body weight (1.6 by default). */
  proteinPerKilogram?: number;
  diet: "vegan";
};

/** A target for one nutrient: at least, at most, or a range, with the source it comes from. */
export type NutrientTarget = {
  nutrient: NutrientName;
  minimum?: number;
  maximum?: number;
  /** Why this number (the reference and any vegan adjustment), as a source identifier. */
  source: string;
  /** True when food alone usually falls short for vegans (shown as information, never as a push). */
  hardFromFood?: boolean;
};

export type NutritionTargets = {
  restingKilocalories: number;
  dailyKilocalories: number;
  targets: readonly NutrientTarget[];
};
