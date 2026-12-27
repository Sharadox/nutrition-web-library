/** The unit a nutrient is counted in. */
export type NutrientUnitSymbol = "kcal" | "g" | "mg" | "µg";

/** A nutrient's unit and how many decimals it shows. */
export type NutrientUnit = { unit: NutrientUnitSymbol; decimals: number };
