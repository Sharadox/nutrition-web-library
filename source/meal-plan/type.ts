import type { Translated } from "@sharadox/internationalization-web-library/locale/type";

/** A meal of the day, at its time, with its Easy and Special choices. */
export type MealSlot<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  /** Local time, `hh:mm`. */
  at: string;
  /** Recipe identifiers: the Easy choices (the first is the default) and the Special ones. */
  easy: readonly string[];
  special: readonly string[];
};

/** Something to take or do every day that isn't a meal (the doctor's B12, sunlight, water). */
export type DailyHabit<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  at?: string;
};

export type MealPlan<Locale extends string = string> = {
  identifier: string;
  title: Translated<Locale>;
  description: Translated<Locale>;
  slots: readonly MealSlot<Locale>[];
  habits: readonly DailyHabit<Locale>[];
};
