import { expect, test } from "vitest";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import { findRecipe } from "@sharadox/nutrition-web-library/recipe-find";

const text = { en: "x", pt: "x" };
const stew: Recipe<"en" | "pt"> = {
  identifier: "stew",
  title: text,
  description: text,
  style: "special",
  slots: [],
  picture: { kind: "none" },
  servings: 4,
  minutes: { active: 20, waiting: 40 },
  ingredients: [],
  steps: [],
  why: text,
  tips: [],
};

test("finds a recipe, or throws naming who asked", () => {
  expect(findRecipe([stew], "stew")).toBe(stew);
  expect(() => findRecipe([stew], "cake")).toThrow('Unknown recipe "cake".');
  expect(() => findRecipe([stew], "cake", 'The meal slot "lunch"')).toThrow(
    'The meal slot "lunch" names the unknown recipe "cake".',
  );
});
