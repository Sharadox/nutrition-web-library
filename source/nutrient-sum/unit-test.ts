import { expect, test } from "vitest";
import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import {
  addNutrients,
  foodNutrients,
  recipeNutrients,
  scaleNutrients,
  servingNutrients,
} from "@sharadox/nutrition-web-library/nutrient-sum";

const text = { en: "x", pt: "x" };

function food(identifier: string, per100Grams: Food["per100Grams"]): Food<"en" | "pt"> {
  return {
    identifier,
    title: text,
    description: text,
    category: "grain",
    picture: { kind: "none" },
    state: "dry",
    per100Grams,
    portion: { grams: 40, words: text },
    why: text,
    usual: true,
    source: "usda-food-data-central",
  };
}

const oats = food("oats", { energyKilocalories: 380, proteinGrams: 13 });
const chia = food("chia", { energyKilocalories: 490, proteinGrams: 17, alphaLinolenicAcidGrams: 18 });

const porridge: Recipe<"en" | "pt"> = {
  identifier: "porridge",
  title: text,
  description: text,
  style: "easy",
  slots: ["breakfast"],
  picture: { kind: "none" },
  servings: 2,
  minutes: { active: 5, waiting: 0 },
  ingredients: [
    { food: "oats", grams: 100, words: text },
    { food: "chia", grams: 20, words: text, optional: true },
  ],
  steps: [text],
  why: text,
  tips: [],
};

test("a food's nutrients scale from its 100 grams", () => {
  expect(foodNutrients(oats, 50)).toEqual({ energyKilocalories: 190, proteinGrams: 6.5 });
});

test("nutrients add, a missing one counting as zero", () => {
  expect(addNutrients({ proteinGrams: 1 }, { proteinGrams: 2, fiberGrams: 3 }, {})).toEqual({
    proteinGrams: 3,
    fiberGrams: 3,
  });
  expect(addNutrients()).toEqual({});
});

test("nutrients scale by a factor", () => {
  expect(scaleNutrients({ proteinGrams: 4, fiberGrams: 2 }, 0.5)).toEqual({ proteinGrams: 2, fiberGrams: 1 });
});

test("a recipe's batch leaves optional ingredients out unless asked", () => {
  expect(recipeNutrients(porridge, [oats, chia])).toEqual({ energyKilocalories: 380, proteinGrams: 13 });
  const withChia = recipeNutrients(porridge, [oats, chia], { includeOptional: true });
  expect(withChia.energyKilocalories).toBeCloseTo(478);
  expect(withChia.alphaLinolenicAcidGrams).toBeCloseTo(3.6);
});

test("a serving is the batch divided by its servings", () => {
  expect(servingNutrients(porridge, [oats, chia])).toEqual({ energyKilocalories: 190, proteinGrams: 6.5 });
  expect(servingNutrients(porridge, [oats, chia], { includeOptional: true }).proteinGrams).toBeCloseTo(8.2);
});

test("an unknown food is a clear error", () => {
  expect(() => recipeNutrients(porridge, [chia])).toThrow('The recipe "porridge" uses the unknown food "oats".');
});
