import type { Translated } from "@sharadox/internationalization-web-library/locale/type";
import type { Nutrients } from "@sharadox/nutrition-web-library/nutrient/type";
import type { Picture } from "@sharadox/nutrition-web-library/picture/type";

export type FoodCategory =
  "legume" | "soy" | "grain" | "vegetable" | "fruit" | "seed" | "nut" | "cacao" | "drink" | "condiment";

/** One food, with its nutrients per 100 grams as eaten (cooked, drained or dry: `state` says which). */
export type Food<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  category: FoodCategory;
  picture: Picture<Locale>;
  /** How the 100 grams are weighed. */
  state: "raw" | "dry" | "cooked" | "drained" | "frozen" | "as-sold";
  per100Grams: Nutrients;
  /** A usual portion, in grams, with its words ("1 cup", "1 tablespoon"). */
  portion: { grams: number; words: Translated<Locale> };
  /** Why it is in the plan. */
  why: Translated<Locale>;
  /** Already in the shopping (true) or added by the plan (false: `why` says what it brings). */
  usual: boolean;
  /** Where the numbers come from (a food composition table and its entry). */
  source: string;
  /** How to keep it, when it matters. */
  storage?: Translated<Locale>;
};
