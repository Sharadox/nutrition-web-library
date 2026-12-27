import { expect, test } from "vitest";
import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { NutritionDay } from "@sharadox/nutrition-web-library/nutrition-record/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import { weekCoverage } from "@sharadox/nutrition-web-library/nutrient-coverage";

const text = { en: "x", pt: "x" };
const foods: Food<"en" | "pt">[] = Array.from({ length: 40 }, (_, index) => ({
  identifier: `food-${index}`,
  title: text,
  description: text,
  category: "grain",
  picture: { kind: "none" },
  state: "dry",
  per100Grams: { energyKilocalories: 350, proteinGrams: 12, fiberGrams: 8, ironMilligrams: 4 },
  portion: { grams: 50, words: text },
  why: text,
  usual: true,
  source: "usda-food-data-central",
}));
const recipes: Recipe<"en" | "pt">[] = Array.from({ length: 10 }, (_, index) => ({
  identifier: `recipe-${index}`,
  title: text,
  description: text,
  style: "easy",
  slots: [],
  picture: { kind: "none" },
  servings: 2,
  minutes: { active: 10, waiting: 0 },
  ingredients: foods.slice(index * 4, index * 4 + 4).map((food) => ({ food: food.identifier, grams: 80, words: text })),
  steps: [],
  why: text,
  tips: [],
}));
const days: NutritionDay[] = Array.from({ length: 365 }, (_, index) => ({
  date: new Date(Date.UTC(2026, 0, 1 + index)).toISOString().slice(0, 10),
  meals: Object.fromEntries(
    [0, 1, 2, 3, 4].map((slot) => [
      `slot-${slot}`,
      { recipe: `recipe-${(index + slot) % 10}`, servings: 1, done: true },
    ]),
  ),
  habits: {},
}));

test("a year of weekly coverage takes well under 50 milliseconds", async ({ bench }) => {
  const result = await bench("weekCoverage", () =>
    weekCoverage(days, { recipes, foods }, [{ nutrient: "proteinGrams", minimum: 100, source: "issn-protein-2017" }]),
  ).run();
  expect(result.latency.mean).toBeLessThan(50);
});
