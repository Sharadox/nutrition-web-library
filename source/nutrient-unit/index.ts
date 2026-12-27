import type { Translated } from "@sharadox/internationalization-web-library/locale/type";
import type { NutrientName } from "@sharadox/nutrition-web-library/nutrient/type";
import type { NutrientUnit } from "@sharadox/nutrition-web-library/nutrient-unit/type";

/**
 * Every nutrient's unit and display decimals, in the order the plan shows them (energy, macronutrients, fats,
 * minerals, vitamins). Decimals follow how precisely the amount matters: whole kilocalories, tenths of grams,
 * hundredths for lysine and riboflavin, whole milligrams and micrograms for the larger amounts.
 *
 * @example
 * NUTRIENT_UNITS.ironMilligrams; // { unit: "mg", decimals: 1 }
 */
export const NUTRIENT_UNITS: Readonly<Record<NutrientName, NutrientUnit>> = {
  energyKilocalories: { unit: "kcal", decimals: 0 },
  proteinGrams: { unit: "g", decimals: 1 },
  carbohydrateGrams: { unit: "g", decimals: 1 },
  sugarGrams: { unit: "g", decimals: 1 },
  fiberGrams: { unit: "g", decimals: 1 },
  fatGrams: { unit: "g", decimals: 1 },
  saturatedFatGrams: { unit: "g", decimals: 1 },
  alphaLinolenicAcidGrams: { unit: "g", decimals: 1 },
  longChainOmega3Milligrams: { unit: "mg", decimals: 0 },
  lysineGrams: { unit: "g", decimals: 2 },
  ironMilligrams: { unit: "mg", decimals: 1 },
  zincMilligrams: { unit: "mg", decimals: 1 },
  calciumMilligrams: { unit: "mg", decimals: 0 },
  magnesiumMilligrams: { unit: "mg", decimals: 0 },
  potassiumMilligrams: { unit: "mg", decimals: 0 },
  sodiumMilligrams: { unit: "mg", decimals: 0 },
  iodineMicrograms: { unit: "µg", decimals: 0 },
  seleniumMicrograms: { unit: "µg", decimals: 0 },
  vitaminCMilligrams: { unit: "mg", decimals: 0 },
  vitaminDMicrograms: { unit: "µg", decimals: 1 },
  vitaminB12Micrograms: { unit: "µg", decimals: 1 },
  folateMicrograms: { unit: "µg", decimals: 0 },
  vitaminAMicrograms: { unit: "µg", decimals: 0 },
  vitaminEMilligrams: { unit: "mg", decimals: 1 },
  vitaminKMicrograms: { unit: "µg", decimals: 0 },
  riboflavinMilligrams: { unit: "mg", decimals: 2 },
  cholineMilligrams: { unit: "mg", decimals: 0 },
};

/**
 * Every nutrient name, in display order.
 *
 * @example
 * NUTRIENT_NAMES[0]; // "energyKilocalories"
 */
export const NUTRIENT_NAMES = Object.keys(NUTRIENT_UNITS) as readonly NutrientName[];

/**
 * Every nutrient's name in English and European Portuguese, in Title Case.
 *
 * @example
 * NUTRIENT_TITLES.fiberGrams.pt; // "Fibra"
 */
export const NUTRIENT_TITLES: Readonly<Record<NutrientName, Translated<"en" | "pt">>> = {
  energyKilocalories: { en: "Energy", pt: "Energia" },
  proteinGrams: { en: "Protein", pt: "Proteína" },
  carbohydrateGrams: { en: "Carbohydrate", pt: "Hidratos de Carbono" },
  sugarGrams: { en: "Sugars", pt: "Açúcares" },
  fiberGrams: { en: "Fiber", pt: "Fibra" },
  fatGrams: { en: "Fat", pt: "Gordura" },
  saturatedFatGrams: { en: "Saturated Fat", pt: "Gordura Saturada" },
  alphaLinolenicAcidGrams: { en: "Plant Omega-3 (ALA)", pt: "Ómega-3 Vegetal (ALA)" },
  longChainOmega3Milligrams: { en: "Omega-3 EPA and DHA", pt: "Ómega-3 EPA e DHA" },
  lysineGrams: { en: "Lysine", pt: "Lisina" },
  ironMilligrams: { en: "Iron", pt: "Ferro" },
  zincMilligrams: { en: "Zinc", pt: "Zinco" },
  calciumMilligrams: { en: "Calcium", pt: "Cálcio" },
  magnesiumMilligrams: { en: "Magnesium", pt: "Magnésio" },
  potassiumMilligrams: { en: "Potassium", pt: "Potássio" },
  sodiumMilligrams: { en: "Sodium", pt: "Sódio" },
  iodineMicrograms: { en: "Iodine", pt: "Iodo" },
  seleniumMicrograms: { en: "Selenium", pt: "Selénio" },
  vitaminCMilligrams: { en: "Vitamin C", pt: "Vitamina C" },
  vitaminDMicrograms: { en: "Vitamin D", pt: "Vitamina D" },
  vitaminB12Micrograms: { en: "Vitamin B12", pt: "Vitamina B12" },
  folateMicrograms: { en: "Folate", pt: "Folato" },
  vitaminAMicrograms: { en: "Vitamin A", pt: "Vitamina A" },
  vitaminEMilligrams: { en: "Vitamin E", pt: "Vitamina E" },
  vitaminKMicrograms: { en: "Vitamin K", pt: "Vitamina K" },
  riboflavinMilligrams: { en: "Riboflavin (B2)", pt: "Riboflavina (B2)" },
  cholineMilligrams: { en: "Choline", pt: "Colina" },
};

/**
 * A nutrient's unit and display decimals.
 *
 * @example
 * nutrientUnit("vitaminB12Micrograms"); // { unit: "µg", decimals: 1 }
 */
export function nutrientUnit(name: NutrientName): NutrientUnit {
  return NUTRIENT_UNITS[name];
}

/**
 * Formats an amount with its unit, in the locale's numbers (a regional tag such as `pt-PT` or `en-US`).
 *
 * @example
 * formatNutrient("proteinGrams", 112.34, "pt-PT"); // "112,3 g"
 */
export function formatNutrient(name: NutrientName, amount: number, locale: string): string {
  const { unit, decimals } = NUTRIENT_UNITS[name];
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: decimals }).format(amount);
  return `${number} ${unit}`;
}
