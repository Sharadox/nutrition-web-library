import { expect, test } from "vitest";
import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import { shoppingList } from "@sharadox/nutrition-web-library/shopping-list";

const text = { en: "x", pt: "x" };
const food = (
  identifier: string,
  category: Food["category"],
  portionGrams: number,
  usual = true,
): Food<"en" | "pt"> => ({
  identifier,
  title: text,
  description: text,
  category,
  picture: { kind: "none" },
  state: "dry",
  per100Grams: {},
  portion: { grams: portionGrams, words: text },
  why: text,
  usual,
  source: "usda-food-data-central",
});
const foods = [
  food("oats", "grain", 40),
  food("rice", "grain", 75),
  food("chia", "seed", 10),
  food("lentils", "legume", 60, false),
  food("salt", "condiment", 5),
];
const recipe = (identifier: string, ingredients: Recipe["ingredients"], servings: number): Recipe<"en" | "pt"> => ({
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
const recipes = [
  recipe(
    "porridge",
    [
      { food: "oats", grams: 80, words: text },
      { food: "chia", grams: 20, words: text },
    ],
    1,
  ),
  recipe(
    "stew",
    [
      { food: "lentils", grams: 240, words: text },
      { food: "rice", grams: 300, words: text },
      { food: "oats", grams: 40, words: text },
      { food: "salt", grams: 4, words: text, optional: true },
    ],
    4,
  ),
];

test("totals every food over the days, grouped by category, the plan's additions marked", () => {
  const list = shoppingList(
    [
      { recipe: "porridge", servings: 1 },
      { recipe: "stew", servings: 2 },
    ],
    7,
    { recipes, foods },
  );
  expect(list.days).toBe(7);
  expect(list.groups).toEqual([
    { category: "legume", items: [{ food: "lentils", grams: 840, portions: 14, usual: false }] },
    {
      category: "grain",
      items: [
        { food: "rice", grams: 1050, portions: 14, usual: true },
        { food: "oats", grams: 700, portions: 17.5, usual: true },
      ],
    },
    { category: "seed", items: [{ food: "chia", grams: 140, portions: 14, usual: true }] },
  ]);
  expect(list.additions).toEqual(["lentils"]);
});

test("optional ingredients can be included", () => {
  const list = shoppingList([{ recipe: "stew", servings: 4 }], 1, { recipes, foods }, { includeOptional: true });
  expect(list.groups.at(-1)).toEqual({
    category: "condiment",
    items: [{ food: "salt", grams: 4, portions: 0.8, usual: true }],
  });
});

test("unknown recipes and foods are clear errors", () => {
  expect(() => shoppingList([{ recipe: "cake", servings: 1 }], 1, { recipes, foods })).toThrow(
    'Unknown recipe "cake".',
  );
  expect(() => shoppingList([{ recipe: "porridge", servings: 1 }], 1, { recipes, foods: [] })).toThrow(
    'The recipe "porridge" uses the unknown food "oats".',
  );
});
