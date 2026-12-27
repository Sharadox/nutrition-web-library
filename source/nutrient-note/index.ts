import type { Translated } from "@sharadox/internationalization-web-library/locale/type";
import type { NutrientName } from "@sharadox/nutrition-web-library/nutrient/type";

/**
 * Short notes, in English and European Portuguese, for the nutrients whose targets need a word of context: what
 * food alone makes hard on a vegan diet, and the suggestions that aren't official targets. Information, never
 * medical advice.
 *
 * @example
 * NUTRIENT_NOTES.vitaminDMicrograms?.en;
 */
export const NUTRIENT_NOTES: Readonly<Partial<Record<NutrientName, Translated<"en" | "pt">>>> = {
  vitaminB12Micrograms: {
    en: "Plants don't provide it reliably: it is covered by your prescribed supplement.",
    pt: "As plantas não a fornecem de forma fiável: está coberta pelo suplemento que o médico receitou.",
  },
  vitaminDMicrograms: {
    en: "Mostly made by the skin in sunlight; few plant foods have it. In winter at Portugal's latitude the sun makes much less, so a blood test tells best.",
    pt: "É sobretudo produzida pela pele ao sol; poucos alimentos vegetais a têm. No inverno, à latitude de Portugal, o sol produz muito menos, por isso uma análise ao sangue é o melhor guia.",
  },
  longChainOmega3Milligrams: {
    en: "EPA and DHA come almost only from fish and algae. There is no official vegan target: 250 mg is EFSA's figure for adults, shown as information.",
    pt: "O EPA e o DHA vêm quase só do peixe e das algas. Não há um valor oficial para veganos: 250 mg é o valor da EFSA para adultos, mostrado como informação.",
  },
  alphaLinolenicAcidGrams: {
    en: "Twice the official Adequate Intake: a suggestion for vegans, as the body makes only a little EPA and DHA from it. Flax, chia and hemp seeds are the richest.",
    pt: "O dobro da Ingestão Adequada oficial: uma sugestão para veganos, porque o corpo só produz um pouco de EPA e DHA a partir dele. A linhaça, a chia e o cânhamo são as sementes mais ricas.",
  },
  ironMilligrams: {
    en: "1.8 times the usual amount, as plant iron is absorbed less. Vitamin C in the same meal (kiwi, mandarin) helps; tea or coffee with the meal hinders.",
    pt: "1,8 vezes o valor habitual, porque o ferro das plantas é menos absorvido. A vitamina C na mesma refeição (kiwi, tangerina) ajuda; chá ou café à refeição atrapalham.",
  },
  zincMilligrams: {
    en: "Up to 50% more than usual, as phytates in grains and legumes hold some back. Soaking, sprouting and fermenting help.",
    pt: "Até 50% mais do que o habitual, porque os fitatos dos cereais e leguminosas retêm parte dele. Demolhar, germinar e fermentar ajudam.",
  },
  iodineMicrograms: {
    en: "Plant foods have little and it varies with the soil: iodized salt (a little) or seaweed in small amounts are the usual sources.",
    pt: "Os alimentos vegetais têm pouco e varia com o solo: o sal iodado (pouco) ou as algas em pequenas quantidades são as fontes habituais.",
  },
  calciumMilligrams: {
    en: "Calcium-set tofu, fortified plant drinks, sesame (tahini) and greens low in oxalate are the best plant sources; spinach's calcium is mostly not absorbed.",
    pt: "O tofu coagulado com cálcio, as bebidas vegetais enriquecidas, o sésamo (tahini) e as verduras pobres em oxalato são as melhores fontes vegetais; o cálcio dos espinafres quase não é absorvido.",
  },
  fiberGrams: {
    en: "No upper limit is set; above about 60 g a day eating enough energy gets harder. Raise it slowly and drink water with it.",
    pt: "Não há limite máximo; acima de cerca de 60 g por dia torna-se mais difícil comer energia suficiente. Aumente aos poucos e beba água.",
  },
  lysineGrams: {
    en: "The amino acid grains are lowest in: legumes, soy and pumpkin seeds cover it.",
    pt: "O aminoácido mais escasso nos cereais: as leguminosas, a soja e as sementes de abóbora cobrem-no.",
  },
};

/**
 * The note for a nutrient, when it has one.
 *
 * @example
 * nutrientNote("vitaminB12Micrograms")?.pt;
 */
export function nutrientNote(nutrient: NutrientName): Translated<"en" | "pt"> | undefined {
  return NUTRIENT_NOTES[nutrient];
}
