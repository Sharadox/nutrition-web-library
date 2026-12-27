import { expect, test } from "vitest";
import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { MealPlan } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import type { NutrientTarget } from "@sharadox/nutrition-web-library/nutrition-target/type";
import type { NutritionDay } from "@sharadox/nutrition-web-library/nutrition-record/type";
import {
  averageCoverage,
  coverageStreak,
  dayCoverage,
  dayNutrients,
  habitStreak,
  mealsDone,
  weekCoverage,
} from "@sharadox/nutrition-web-library/nutrient-coverage";

const text = { en: "x", pt: "x" };
const food = (identifier: string, per100Grams: Food["per100Grams"]): Food<"en" | "pt"> => ({
  identifier,
  title: text,
  description: text,
  category: "legume",
  picture: { kind: "none" },
  state: "drained",
  per100Grams,
  portion: { grams: 100, words: text },
  why: text,
  usual: true,
  source: "usda-food-data-central",
});
const beans = food("beans", { proteinGrams: 10, sodiumMilligrams: 400 });
const kiwi = food("kiwi", { vitaminCMilligrams: 90 });
const recipe = (identifier: string, ingredients: Recipe["ingredients"], servings = 1): Recipe<"en" | "pt"> => ({
  identifier,
  title: text,
  description: text,
  style: "easy",
  slots: [],
  picture: { kind: "none" },
  servings,
  minutes: { active: 1, waiting: 0 },
  ingredients,
  steps: [],
  why: text,
  tips: [],
});
const context = {
  foods: [beans, kiwi],
  recipes: [
    recipe("bowl", [{ food: "beans", grams: 400, words: text }], 2),
    recipe("fruit", [{ food: "kiwi", grams: 100, words: text }]),
  ],
};
const targets: NutrientTarget[] = [
  { nutrient: "proteinGrams", minimum: 30, source: "a" },
  { nutrient: "sodiumMilligrams", maximum: 1000, source: "b" },
  { nutrient: "vitaminCMilligrams", minimum: 90, maximum: 2000, source: "c", hardFromFood: true },
];
const plan: MealPlan<"en" | "pt"> = {
  identifier: "plan",
  title: text,
  description: text,
  slots: [
    { identifier: "lunch", title: text, description: text, at: "12:00", easy: ["bowl"], special: [] },
    { identifier: "snack", title: text, description: text, at: "16:00", easy: ["fruit"], special: [] },
  ],
  habits: [{ identifier: "b12", title: text, description: text }],
};
const day = (
  date: string,
  lunch: boolean,
  snack: boolean,
  b12 = true,
  extras?: Record<string, number>,
): NutritionDay => ({
  date,
  meals: {
    lunch: { recipe: "bowl", servings: 1, done: lunch },
    snack: { recipe: "fruit", servings: 2, done: snack },
  },
  habits: { b12 },
  ...(extras === undefined ? {} : { extras }),
});

test("a day's nutrients count only meals done, by servings, plus extras", () => {
  expect(dayNutrients(day("2026-12-21", true, true), context)).toEqual({
    proteinGrams: 20,
    sodiumMilligrams: 800,
    vitaminCMilligrams: 180,
  });
  expect(dayNutrients(day("2026-12-21", false, true, true, { beans: 50 }), context)).toEqual({
    vitaminCMilligrams: 180,
    proteinGrams: 5,
    sodiumMilligrams: 200,
  });
});

test("an unknown recipe in a record is a clear error", () => {
  const broken: NutritionDay = {
    date: "2026-12-21",
    meals: { lunch: { recipe: "gone", servings: 1, done: true } },
    habits: {},
  };
  expect(() => dayNutrients(broken, context)).toThrow('Unknown recipe "gone".');
});

test("each nutrient's share and state against its target", () => {
  expect(dayCoverage(day("2026-12-21", true, false), context, targets)).toEqual([
    { nutrient: "proteinGrams", amount: 20, minimum: 30, share: 20 / 30, state: "below", source: "a" },
    { nutrient: "sodiumMilligrams", amount: 800, maximum: 1000, share: 0.8, state: "within", source: "b" },
    {
      nutrient: "vitaminCMilligrams",
      amount: 0,
      minimum: 90,
      maximum: 2000,
      share: 0,
      state: "below",
      source: "c",
      hardFromFood: true,
    },
  ]);
  const heavy = dayCoverage(day("2026-12-21", true, true, true, { beans: 200 }), context, targets);
  expect(heavy.map(({ state }) => state)).toEqual(["within", "above", "within"]);
});

test("averages over days, and per week from Monday", () => {
  const days = [day("2026-12-20", true, true), day("2026-12-21", true, false), day("2026-12-22", false, false)];
  const average = averageCoverage(days, context, targets);
  expect(average[0]?.nutrient).toBe("proteinGrams");
  expect(average[0]?.amount).toBeCloseTo(40 / 3);
  expect(averageCoverage([], context, targets)[0]).toMatchObject({ amount: 0, state: "below" });
  const weeks = weekCoverage(days, context, targets);
  expect(weeks.map(({ weekStart, days: count }) => [weekStart, count])).toEqual([
    ["2026-12-14", 1],
    ["2026-12-21", 2],
  ]);
  expect(weeks[1]?.coverage[0]).toMatchObject({ amount: 10 });
});

test("meals done per day count the plan's slots", () => {
  expect(mealsDone(day("2026-12-21", true, false), plan)).toEqual({ done: 1, total: 2 });
  expect(mealsDone({ date: "2026-12-21", meals: {}, habits: {} }, plan)).toEqual({ done: 0, total: 2 });
});

test("the meal streak counts whole days back from today, an unfinished today not breaking it", () => {
  const days = [
    day("2026-12-24", true, true),
    day("2026-12-26", true, true),
    day("2026-12-25", true, true),
    day("2026-12-27", true, false),
    day("2026-12-22", true, true),
  ];
  expect(coverageStreak(days, plan, "2026-12-27")).toBe(3);
  expect(coverageStreak([...days.slice(0, 3), day("2026-12-27", true, true)], plan, "2026-12-27")).toBe(4);
  expect(coverageStreak(days, plan, "2026-12-30")).toBe(0);
  expect(coverageStreak([], plan, "2026-12-27")).toBe(0);
});

test("a habit's streak works the same way", () => {
  const days = [day("2026-12-25", true, true), day("2026-12-26", true, true), day("2026-12-27", true, true, false)];
  expect(habitStreak(days, "b12", "2026-12-27")).toBe(2);
  expect(habitStreak(days, "water", "2026-12-27")).toBe(0);
});
