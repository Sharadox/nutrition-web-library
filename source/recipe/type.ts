import type { Translated } from "@sharadox/internationalization-web-library/locale/type";
import type { Picture } from "@sharadox/nutrition-web-library/picture/type";

/** Easy: fast, every day. Special: takes longer, still healthy, tastier. */
export type RecipeStyle = "easy" | "special";

export type Ingredient<Locale extends string = string> = {
  food: string;
  grams: number;
  /** In kitchen words ("2 tablespoons", "half a block"). */
  words: Translated<Locale>;
  optional?: boolean;
};

export type Recipe<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  style: RecipeStyle;
  /** The meal slots it fits (identifiers of the meal plan's slots). */
  slots: readonly string[];
  picture: Picture<Locale>;
  servings: number;
  /** Minutes of hands-on work and of waiting (cooking, soaking), per batch. */
  minutes: { active: number; waiting: number };
  /** Ingredients for every serving of the batch together. */
  ingredients: readonly Ingredient<Locale>[];
  steps: readonly Translated<Locale>[];
  /** Why it is in the plan: what it brings to the day. */
  why: Translated<Locale>;
  /** Make ahead, keep, swap: short practical tips. */
  tips: readonly Translated<Locale>[];
  /** Keeps in the fridge this many days (a batch recipe). */
  keepsDays?: number;
};
