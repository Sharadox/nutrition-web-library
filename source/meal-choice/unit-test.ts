import { expect, test } from "vitest";
import type { MealPlan, MealSlot } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import { choicesFor, dayPlanFor, defaultRecipeFor } from "@sharadox/nutrition-web-library/meal-choice";

const text = { en: "x", pt: "x" };
const recipe = (identifier: string, style: Recipe["style"]): Recipe<"en" | "pt"> => ({
  identifier,
  title: text,
  description: text,
  style,
  slots: ["lunch"],
  picture: { kind: "none" },
  servings: 1,
  minutes: { active: 1, waiting: 0 },
  ingredients: [],
  steps: [],
  why: text,
  tips: [],
});
const recipes = [recipe("bowl", "easy"), recipe("pasta", "easy"), recipe("curry", "special")];
const lunch: MealSlot<"en" | "pt"> = {
  identifier: "lunch",
  title: text,
  description: text,
  at: "12:00",
  easy: ["bowl", "pasta"],
  special: ["curry"],
};
const empty: MealSlot<"en" | "pt"> = { ...lunch, identifier: "empty", easy: [], special: [] };
const plan: MealPlan<"en" | "pt"> = { identifier: "plan", title: text, description: text, slots: [lunch], habits: [] };

test("the default is the first Easy choice", () => {
  expect(defaultRecipeFor(lunch)).toBe("bowl");
  expect(() => defaultRecipeFor(empty)).toThrow('The meal slot "empty" has no Easy recipe.');
});

test("lists a slot's choices of one style as recipes", () => {
  expect(choicesFor(lunch, "easy", recipes).map(({ identifier }) => identifier)).toEqual(["bowl", "pasta"]);
  expect(choicesFor(lunch, "special", recipes).map(({ identifier }) => identifier)).toEqual(["curry"]);
  expect(() => choicesFor(lunch, "easy", [])).toThrow('The meal slot "lunch" names the unknown recipe "bowl".');
});

test("a day's plan takes the record's choice, else the default", () => {
  expect(dayPlanFor(plan)).toEqual([{ slot: "lunch", recipe: "bowl", servings: 1, done: false, chosen: false }]);
  expect(
    dayPlanFor(plan, {
      date: "2026-12-27",
      meals: { lunch: { recipe: "curry", servings: 1.5, done: true } },
      habits: {},
    }),
  ).toEqual([{ slot: "lunch", recipe: "curry", servings: 1.5, done: true, chosen: true }]);
});
