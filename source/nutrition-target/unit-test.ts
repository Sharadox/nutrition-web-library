import { expect, test } from "vitest";
import type { NutritionProfile } from "@sharadox/nutrition-web-library/nutrition-target/type";
import { ageAt, dailyEnergy, nutritionTargets, restingEnergy } from "@sharadox/nutrition-web-library/nutrition-target";
import { findNutritionSource } from "@sharadox/nutrition-web-library/nutrition-source";

const man: NutritionProfile = {
  birthDate: "2001-11-20",
  sex: "male",
  heightCentimeters: 180,
  weightKilograms: 72,
  activityFactor: 1.4,
  trainingKilocalories: 450,
  goal: "gain-slowly",
  diet: "vegan",
};
const today = "2026-12-27";

test("the age counts whole years, the birthday included", () => {
  expect(ageAt("2001-11-20", "2026-12-27")).toBe(25);
  expect(ageAt("2001-11-20", "2026-11-19")).toBe(24);
  expect(ageAt("2001-11-20", "2026-11-20")).toBe(25);
  expect(ageAt("2001-11-20", "2026-10-30")).toBe(24);
});

test("resting energy follows Mifflin-St Jeor", () => {
  expect(restingEnergy(man, today)).toBe(1725);
  expect(restingEnergy({ ...man, sex: "female" }, today)).toBe(1559);
});

test("daily energy is resting × activity + training, then the goal", () => {
  expect(dailyEnergy(man, today)).toBe(3115);
  expect(dailyEnergy({ ...man, goal: "maintain" }, today)).toBe(2865);
  expect(dailyEnergy({ ...man, goal: "lose-slowly" }, today)).toBe(2565);
});

test("the targets for a 25-year-old man, 180 cm, 72 kg, activity 1.4, 450 training kilocalories, gaining slowly", () => {
  const result = nutritionTargets(man, today);
  expect(result.restingKilocalories).toBe(1725);
  expect(result.dailyKilocalories).toBe(3115);
  expect(Object.fromEntries(result.targets.map(({ nutrient, ...rest }) => [nutrient, rest]))).toEqual({
    energyKilocalories: { minimum: 2959, maximum: 3271, source: "mifflin-st-jeor-1990" },
    proteinGrams: { minimum: 115.2, source: "issn-protein-2017" },
    carbohydrateGrams: { minimum: 391, maximum: 507.8, source: "acsm-nutrition-athletic-performance-2016" },
    fatGrams: { minimum: 69.2, maximum: 121.1, source: "iom-energy-macronutrients-2005" },
    saturatedFatGrams: { maximum: 34.6, source: "who-healthy-diet-2026" },
    fiberGrams: { minimum: 43.6, source: "iom-energy-macronutrients-2005" },
    alphaLinolenicAcidGrams: { minimum: 3.2, source: "academy-nutrition-dietetics-vegetarian-2016" },
    longChainOmega3Milligrams: { minimum: 250, source: "efsa-fats-2010", hardFromFood: true },
    lysineGrams: { minimum: 2.16, source: "who-fao-unu-protein-2007" },
    ironMilligrams: { minimum: 14.4, maximum: 45, source: "iom-micronutrients-2001" },
    zincMilligrams: { minimum: 16.5, maximum: 40, source: "iom-micronutrients-2001" },
    calciumMilligrams: { minimum: 1000, maximum: 2500, source: "iom-calcium-vitamin-d-2011" },
    magnesiumMilligrams: { minimum: 400, source: "iom-calcium-magnesium-1997" },
    potassiumMilligrams: { minimum: 3400, source: "nasem-sodium-potassium-2019" },
    sodiumMilligrams: { maximum: 2000, source: "who-healthy-diet-2026" },
    iodineMicrograms: { minimum: 150, maximum: 1100, source: "iom-micronutrients-2001" },
    seleniumMicrograms: { minimum: 55, maximum: 400, source: "iom-antioxidants-2000" },
    vitaminCMilligrams: { minimum: 90, maximum: 2000, source: "iom-antioxidants-2000" },
    vitaminDMicrograms: { minimum: 15, maximum: 100, source: "iom-calcium-vitamin-d-2011", hardFromFood: true },
    vitaminB12Micrograms: { minimum: 2.4, source: "iom-b-vitamins-choline-1998", hardFromFood: true },
    folateMicrograms: { minimum: 400, source: "iom-b-vitamins-choline-1998" },
    vitaminAMicrograms: { minimum: 900, source: "iom-micronutrients-2001" },
    vitaminEMilligrams: { minimum: 15, source: "iom-antioxidants-2000" },
    vitaminKMicrograms: { minimum: 120, source: "iom-micronutrients-2001" },
    riboflavinMilligrams: { minimum: 1.3, source: "iom-b-vitamins-choline-1998" },
    cholineMilligrams: { minimum: 550, maximum: 3500, source: "iom-b-vitamins-choline-1998" },
  });
});

test("every target's source is in the list of sources", () => {
  for (const target of nutritionTargets(man, today).targets) {
    expect(findNutritionSource(target.source).identifier).toBe(target.source);
  }
});

test("women's references, and the bands after 30, 50 and 70", () => {
  const woman = { ...man, sex: "female" as const };
  const value = (profile: NutritionProfile, date: string, nutrient: string) =>
    nutritionTargets(profile, date).targets.find((target) => target.nutrient === nutrient);
  expect(value(woman, today, "ironMilligrams")).toMatchObject({ minimum: 32.4 });
  expect(value(woman, today, "zincMilligrams")).toMatchObject({ minimum: 12 });
  expect(value(woman, today, "magnesiumMilligrams")).toMatchObject({ minimum: 310 });
  expect(value(woman, today, "alphaLinolenicAcidGrams")).toMatchObject({ minimum: 2.2 });
  expect(value(woman, today, "potassiumMilligrams")).toMatchObject({ minimum: 2600 });
  expect(value(woman, today, "vitaminCMilligrams")).toMatchObject({ minimum: 75 });
  expect(value(woman, today, "vitaminAMicrograms")).toMatchObject({ minimum: 700 });
  expect(value(woman, today, "vitaminKMicrograms")).toMatchObject({ minimum: 90 });
  expect(value(woman, today, "riboflavinMilligrams")).toMatchObject({ minimum: 1.1 });
  expect(value(woman, today, "cholineMilligrams")).toMatchObject({ minimum: 425 });
  expect(value(woman, "2036-12-27", "magnesiumMilligrams")).toMatchObject({ minimum: 320 });
  expect(value(man, "2036-12-27", "magnesiumMilligrams")).toMatchObject({ minimum: 420 });
  expect(value(woman, "2056-12-27", "ironMilligrams")).toMatchObject({ minimum: 14.4 });
  expect(value(woman, "2056-12-27", "calciumMilligrams")).toMatchObject({ minimum: 1200, maximum: 2000 });
  expect(value(man, "2056-12-27", "calciumMilligrams")).toMatchObject({ minimum: 1000, maximum: 2000 });
  expect(value(man, "2076-12-27", "calciumMilligrams")).toMatchObject({ minimum: 1200, maximum: 2000 });
  expect(value(man, "2076-12-27", "vitaminDMicrograms")).toMatchObject({ minimum: 20 });
});

test("protein per kilogram can be set, and the carbohydrate floor of 3 g/kg holds on a small energy budget", () => {
  const small = { ...man, activityFactor: 1, trainingKilocalories: 0, goal: "lose-slowly" as const };
  const targets = nutritionTargets({ ...small, proteinPerKilogram: 2 }, today).targets;
  expect(targets.find((target) => target.nutrient === "proteinGrams")).toMatchObject({ minimum: 144 });
  expect(targets.find((target) => target.nutrient === "carbohydrateGrams")).toMatchObject({
    minimum: 216,
    maximum: 216,
  });
});

test("the references are for adults: under 19 is refused", () => {
  expect(() => nutritionTargets(man, "2019-12-27")).toThrow(
    "These targets use adult references (19 years and over); this profile is 18.",
  );
});
