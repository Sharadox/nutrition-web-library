import type { NutrientName } from "@sharadox/nutrition-web-library/nutrient/type";
import type {
  NutrientTarget,
  NutritionProfile,
  NutritionTargets,
} from "@sharadox/nutrition-web-library/nutrition-target/type";
import { NUTRIENT_UNITS } from "@sharadox/nutrition-web-library/nutrient-unit";

/** Kilocalories added or taken away a day for each goal: +250 is about 0.25 kg a week of gain, −300 a slow loss. */
const GOAL_KILOCALORIES: Readonly<Record<NutritionProfile["goal"], number>> = {
  maintain: 0,
  "gain-slowly": 250,
  "lose-slowly": -300,
};

/** The energy band: a day's intake swings, so ±5% around the target counts as on target. */
const ENERGY_BAND = 0.05;

/**
 * Whole years between a birth date and a day (both `yyyy-mm-dd`), the birthday itself counting.
 *
 * @example
 * ageAt("1990-01-15", "2026-01-15"); // 36
 */
export function ageAt(birthDate: string, today: string): number {
  const [birthYear, birthMonth, birthDay] = birthDate.split("-").map(Number) as [number, number, number];
  const [year, month, day] = today.split("-").map(Number) as [number, number, number];
  const birthdayPassed = month > birthMonth || (month === birthMonth && day >= birthDay);
  return year - birthYear - (birthdayPassed ? 0 : 1);
}

/**
 * Resting energy in kilocalories a day by Mifflin-St Jeor (1990): 10 × kg + 6.25 × cm − 5 × age, + 5 for men,
 * − 161 for women. The age is taken at `today` (`yyyy-mm-dd`).
 *
 * @example
 * restingEnergy(profile, "2026-12-27"); // 1725 for a man of 25, 180 cm, 72 kg
 */
export function restingEnergy(profile: NutritionProfile, today: string): number {
  const age = ageAt(profile.birthDate, today);
  const sexTerm = profile.sex === "male" ? 5 : -161;
  return Math.round(10 * profile.weightKilograms + 6.25 * profile.heightCentimeters - 5 * age + sexTerm);
}

/**
 * Daily energy in kilocalories: resting × activity factor + training, then the goal (+250 gaining slowly, −300
 * losing slowly, 0 maintaining).
 *
 * @example
 * dailyEnergy(profile, "2026-12-27"); // 3115 for that man with activity 1.4, 450 training kilocalories, gaining slowly
 */
export function dailyEnergy(profile: NutritionProfile, today: string): number {
  return Math.round(
    restingEnergy(profile, today) * profile.activityFactor +
      profile.trainingKilocalories +
      GOAL_KILOCALORIES[profile.goal],
  );
}

function rounded(nutrient: NutrientName, amount: number): number {
  const factor = 10 ** NUTRIENT_UNITS[nutrient].decimals;
  return Math.round(amount * factor) / factor;
}

function target(
  nutrient: NutrientName,
  source: string,
  minimum?: number,
  maximum?: number,
  hardFromFood?: boolean,
): NutrientTarget {
  return {
    nutrient,
    ...(minimum === undefined ? {} : { minimum: rounded(nutrient, minimum) }),
    ...(maximum === undefined ? {} : { maximum: rounded(nutrient, maximum) }),
    source,
    ...(hardFromFood === true ? { hardFromFood } : {}),
  };
}

/**
 * Every daily target for an adult on a vegan diet, from the profile at `today` (`yyyy-mm-dd`).
 *
 * - Energy: `dailyEnergy`, ±5% (Mifflin-St Jeor 1990).
 * - Protein: at least `proteinPerKilogram` (1.6 by default) × kg (ISSN 2017; Morton 2018 found no further gain
 *   above about 1.6). No maximum: more is safe for healthy kidneys, just not needed.
 * - Fat: 20–35% of energy (IOM AMDR); saturated fat under 10% (WHO).
 * - Carbohydrate: what energy leaves after protein and fat, never under 3 g/kg (ACSM 2016, light to moderate
 *   training).
 * - Fiber: at least 14 g per 1000 kcal (IOM). No upper reference exists; above about 60 g a day eating enough
 *   energy gets harder, so raise it slowly, with water.
 * - Minerals and vitamins: the IOM Recommended Dietary Allowances or Adequate Intakes for the person's sex and age
 *   band, with the Tolerable Upper Intake Level as the maximum where it applies to food. Vegan adjustments: iron
 *   × 1.8 and zinc × 1.5 (IOM 2001: plant iron and zinc are absorbed less); plant omega-3 (ALA) twice the
 *   Adequate Intake (a suggestion when no EPA and DHA are eaten, after the Academy of Nutrition and Dietetics
 *   2016); lysine 30 mg/kg (WHO/FAO/UNU 2007).
 * - Information rather than push (`hardFromFood`): EPA and DHA 250 mg (EFSA 2010, no vegan target), vitamin D
 *   (mostly made in sunlit skin) and vitamin B12 (only reliable from a supplement or fortified food).
 * - Sugars have no target: the WHO limit is on free sugars, and a food's sugars count fruit's too.
 *
 * Adult references only: a profile under 19 throws.
 *
 * @example
 * nutritionTargets(profile, "2026-12-27").targets.find((target) => target.nutrient === "ironMilligrams");
 * // { nutrient: "ironMilligrams", minimum: 14.4, maximum: 45, source: "iom-micronutrients-2001" }
 */
export function nutritionTargets(profile: NutritionProfile, today: string): NutritionTargets {
  const age = ageAt(profile.birthDate, today);
  if (age < 19) {
    throw new Error(`These targets use adult references (19 years and over); this profile is ${age}.`);
  }
  const male = profile.sex === "male";
  const weight = profile.weightKilograms;
  const restingKilocalories = restingEnergy(profile, today);
  const dailyKilocalories = dailyEnergy(profile, today);
  const protein = (profile.proteinPerKilogram ?? 1.6) * weight;
  const fatMinimum = (dailyKilocalories * 0.2) / 9;
  const fatMaximum = (dailyKilocalories * 0.35) / 9;
  const carbohydrateFloor = 3 * weight;
  const carbohydrateMinimum = Math.max(carbohydrateFloor, (dailyKilocalories - protein * 4 - fatMaximum * 9) / 4);
  const carbohydrateMaximum = Math.max(carbohydrateMinimum, (dailyKilocalories - protein * 4 - fatMinimum * 9) / 4);
  const pick = (man: number, woman: number) => (male ? man : woman);

  return {
    restingKilocalories,
    dailyKilocalories,
    targets: [
      target(
        "energyKilocalories",
        "mifflin-st-jeor-1990",
        dailyKilocalories * (1 - ENERGY_BAND),
        dailyKilocalories * (1 + ENERGY_BAND),
      ),
      target("proteinGrams", "issn-protein-2017", protein),
      target("carbohydrateGrams", "acsm-nutrition-athletic-performance-2016", carbohydrateMinimum, carbohydrateMaximum),
      target("fatGrams", "iom-energy-macronutrients-2005", fatMinimum, fatMaximum),
      target("saturatedFatGrams", "who-healthy-diet-2026", undefined, (dailyKilocalories * 0.1) / 9),
      target("fiberGrams", "iom-energy-macronutrients-2005", (14 * dailyKilocalories) / 1000),
      target("alphaLinolenicAcidGrams", "academy-nutrition-dietetics-vegetarian-2016", 2 * pick(1.6, 1.1)),
      target("longChainOmega3Milligrams", "efsa-fats-2010", 250, undefined, true),
      target("lysineGrams", "who-fao-unu-protein-2007", (30 * weight) / 1000),
      target("ironMilligrams", "iom-micronutrients-2001", 1.8 * (male || age > 50 ? 8 : 18), 45),
      target("zincMilligrams", "iom-micronutrients-2001", 1.5 * pick(11, 8), 40),
      target(
        "calciumMilligrams",
        "iom-calcium-vitamin-d-2011",
        age > (male ? 70 : 50) ? 1200 : 1000,
        age > 50 ? 2000 : 2500,
      ),
      target("magnesiumMilligrams", "iom-calcium-magnesium-1997", age > 30 ? pick(420, 320) : pick(400, 310)),
      target("potassiumMilligrams", "nasem-sodium-potassium-2019", pick(3400, 2600)),
      target("sodiumMilligrams", "who-healthy-diet-2026", undefined, 2000),
      target("iodineMicrograms", "iom-micronutrients-2001", 150, 1100),
      target("seleniumMicrograms", "iom-antioxidants-2000", 55, 400),
      target("vitaminCMilligrams", "iom-antioxidants-2000", pick(90, 75), 2000),
      target("vitaminDMicrograms", "iom-calcium-vitamin-d-2011", age > 70 ? 20 : 15, 100, true),
      target("vitaminB12Micrograms", "iom-b-vitamins-choline-1998", 2.4, undefined, true),
      target("folateMicrograms", "iom-b-vitamins-choline-1998", 400),
      target("vitaminAMicrograms", "iom-micronutrients-2001", pick(900, 700)),
      target("vitaminEMilligrams", "iom-antioxidants-2000", 15),
      target("vitaminKMicrograms", "iom-micronutrients-2001", pick(120, 90)),
      target("riboflavinMilligrams", "iom-b-vitamins-choline-1998", pick(1.3, 1.1)),
      target("cholineMilligrams", "iom-b-vitamins-choline-1998", pick(550, 425), 3500),
    ],
  };
}
