import { expect, test } from "vitest";
import {
  NUTRIENT_NAMES,
  NUTRIENT_TITLES,
  NUTRIENT_UNITS,
  formatNutrient,
  nutrientUnit,
} from "@sharadox/nutrition-web-library/nutrient-unit";

test("every nutrient has a unit that matches its name, decimals and a title in both languages", () => {
  expect(NUTRIENT_NAMES).toHaveLength(27);
  for (const name of NUTRIENT_NAMES) {
    const { unit, decimals } = NUTRIENT_UNITS[name];
    const expected = name.endsWith("Kilocalories")
      ? "kcal"
      : name.endsWith("Milligrams")
        ? "mg"
        : name.endsWith("Micrograms")
          ? "µg"
          : "g";
    expect(unit, name).toBe(expected);
    expect(decimals, name).toBeGreaterThanOrEqual(0);
    expect(NUTRIENT_TITLES[name].en.length, name).toBeGreaterThan(0);
    expect(NUTRIENT_TITLES[name].pt.length, name).toBeGreaterThan(0);
  }
});

test("reads one nutrient's unit", () => {
  expect(nutrientUnit("vitaminB12Micrograms")).toEqual({ unit: "µg", decimals: 1 });
  expect(nutrientUnit("energyKilocalories")).toEqual({ unit: "kcal", decimals: 0 });
});

test("formats an amount with its unit in the locale's numbers", () => {
  expect(formatNutrient("proteinGrams", 112.34, "en-US")).toBe("112.3 g");
  expect(formatNutrient("proteinGrams", 112.34, "pt-PT")).toBe("112,3 g");
  expect(formatNutrient("energyKilocalories", 2850.4, "en-US")).toBe("2,850 kcal");
  expect(formatNutrient("ironMilligrams", 14, "en-US")).toBe("14 mg");
});
