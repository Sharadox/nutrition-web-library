/** Every nutrient the plan follows. Amounts: energy in kilocalories, the rest in the unit its name ends with. */
export type NutrientName =
  | "energyKilocalories"
  | "proteinGrams"
  | "carbohydrateGrams"
  | "sugarGrams"
  | "fiberGrams"
  | "fatGrams"
  | "saturatedFatGrams"
  /** Alpha-linolenic acid, the plant omega-3. */
  | "alphaLinolenicAcidGrams"
  /** EPA and DHA together, the long-chain omega-3 (almost none in plants but algae). */
  | "longChainOmega3Milligrams"
  | "lysineGrams"
  | "ironMilligrams"
  | "zincMilligrams"
  | "calciumMilligrams"
  | "magnesiumMilligrams"
  | "potassiumMilligrams"
  | "sodiumMilligrams"
  | "iodineMicrograms"
  | "seleniumMicrograms"
  | "vitaminCMilligrams"
  | "vitaminDMicrograms"
  | "vitaminB12Micrograms"
  | "folateMicrograms"
  | "vitaminAMicrograms"
  | "vitaminEMilligrams"
  | "vitaminKMicrograms"
  | "riboflavinMilligrams"
  | "cholineMilligrams";

/** Amounts of nutrients; a missing one counts as zero. */
export type Nutrients = Readonly<Partial<Record<NutrientName, number>>>;
