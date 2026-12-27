import { expect, test } from "vitest";
import type { Food } from "@sharadox/nutrition-web-library/food/type";
import { findFood, foodIndex } from "@sharadox/nutrition-web-library/food-find";

const text = { en: "x", pt: "x" };
const tofu: Food<"en" | "pt"> = {
  identifier: "tofu",
  title: text,
  description: text,
  category: "soy",
  picture: { kind: "none" },
  state: "as-sold",
  per100Grams: { proteinGrams: 12 },
  portion: { grams: 100, words: text },
  why: text,
  usual: true,
  source: "usda-food-data-central",
};

test("finds a food by its identifier, in a list or an index", () => {
  expect(findFood([tofu], "tofu")).toBe(tofu);
  expect(findFood(foodIndex([tofu]), "tofu")).toBe(tofu);
});

test("an unknown food throws, naming who asked", () => {
  expect(() => findFood([tofu], "seitan")).toThrow('Unknown food "seitan".');
  expect(() => findFood([tofu], "seitan", 'The recipe "stew"')).toThrow(
    'The recipe "stew" uses the unknown food "seitan".',
  );
});

test("an index refuses two foods with one identifier", () => {
  expect(() => foodIndex([tofu, tofu])).toThrow('Two foods share the identifier "tofu".');
});
