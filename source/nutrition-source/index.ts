import type { NutritionSource } from "@sharadox/nutrition-web-library/nutrition-source/type";

const IOM = "Institute of Medicine, Food and Nutrition Board";
const NIH = "National Institutes of Health, Office of Dietary Supplements";
const CONSULTED = "2026-12-27";

function article(source: Omit<NutritionSource, "address"> & { doi: string }): NutritionSource {
  return { ...source, address: `https://doi.org/${source.doi}` };
}

function factSheet(identifier: string, nutrient: string, page: string): NutritionSource {
  return {
    identifier,
    title: `${nutrient}: Fact Sheet for Health Professionals`,
    authors: NIH,
    address: `https://ods.od.nih.gov/factsheets/${page}-HealthProfessional/`,
    consulted: CONSULTED,
  };
}

/**
 * Every reference the nutrition targets and food data come from. Titles, years and DOIs were checked against
 * Crossref and doi.org; pages without a DOI link to the organization's own page.
 *
 * The primary set for targets is the Dietary Reference Intakes of the Institute of Medicine (now the National
 * Academies of Sciences, Engineering, and Medicine), because they state the vegetarian adjustments (iron × 1.8,
 * zinc up to 50% more); EFSA's values are close and serve where the IOM has none (EPA and DHA).
 *
 * @example
 * NUTRITION_SOURCES.map((source) => source.title);
 */
export const NUTRITION_SOURCES: readonly NutritionSource[] = [
  {
    identifier: "who-healthy-diet-2026",
    title: "Healthy Diet (fact sheet)",
    authors: "World Health Organization",
    year: 2026,
    address: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
    consulted: CONSULTED,
  },
  article({
    identifier: "iom-dietary-reference-intakes-2006",
    title: "Dietary Reference Intakes: The Essential Guide to Nutrient Requirements",
    authors: IOM,
    year: 2006,
    publication: "The National Academies Press",
    doi: "10.17226/11537",
  }),
  article({
    identifier: "iom-energy-macronutrients-2005",
    title:
      "Dietary Reference Intakes for Energy, Carbohydrate, Fiber, Fat, Fatty Acids, Cholesterol, Protein, and Amino Acids",
    authors: IOM,
    year: 2005,
    publication: "The National Academies Press",
    doi: "10.17226/10490",
  }),
  article({
    identifier: "iom-micronutrients-2001",
    title:
      "Dietary Reference Intakes for Vitamin A, Vitamin K, Arsenic, Boron, Chromium, Copper, Iodine, Iron, Manganese, Molybdenum, Nickel, Silicon, Vanadium, and Zinc",
    authors: IOM,
    year: 2001,
    publication: "The National Academies Press",
    doi: "10.17226/10026",
  }),
  article({
    identifier: "iom-calcium-vitamin-d-2011",
    title: "Dietary Reference Intakes for Calcium and Vitamin D",
    authors: IOM,
    year: 2011,
    publication: "The National Academies Press",
    doi: "10.17226/13050",
  }),
  article({
    identifier: "iom-calcium-magnesium-1997",
    title: "Dietary Reference Intakes for Calcium, Phosphorus, Magnesium, Vitamin D, and Fluoride",
    authors: IOM,
    year: 1997,
    publication: "The National Academies Press",
    doi: "10.17226/5776",
  }),
  article({
    identifier: "iom-b-vitamins-choline-1998",
    title:
      "Dietary Reference Intakes for Thiamin, Riboflavin, Niacin, Vitamin B6, Folate, Vitamin B12, Pantothenic Acid, Biotin, and Choline",
    authors: IOM,
    year: 1998,
    publication: "The National Academies Press",
    doi: "10.17226/6015",
  }),
  article({
    identifier: "iom-antioxidants-2000",
    title: "Dietary Reference Intakes for Vitamin C, Vitamin E, Selenium, and Carotenoids",
    authors: IOM,
    year: 2000,
    publication: "The National Academies Press",
    doi: "10.17226/9810",
  }),
  article({
    identifier: "nasem-sodium-potassium-2019",
    title: "Dietary Reference Intakes for Sodium and Potassium",
    authors: "National Academies of Sciences, Engineering, and Medicine",
    year: 2019,
    publication: "The National Academies Press",
    doi: "10.17226/25353",
  }),
  factSheet("nih-ods-iron", "Iron", "Iron"),
  factSheet("nih-ods-zinc", "Zinc", "Zinc"),
  factSheet("nih-ods-iodine", "Iodine", "Iodine"),
  factSheet("nih-ods-calcium", "Calcium", "Calcium"),
  factSheet("nih-ods-vitamin-d", "Vitamin D", "VitaminD"),
  factSheet("nih-ods-vitamin-b12", "Vitamin B12", "VitaminB12"),
  factSheet("nih-ods-omega-3", "Omega-3 Fatty Acids", "Omega3FattyAcids"),
  article({
    identifier: "efsa-dietary-reference-values-2017",
    title: "Dietary Reference Values for Nutrients: Summary Report (version updated in 2019)",
    authors: "European Food Safety Authority (EFSA)",
    year: 2017,
    publication: "EFSA Supporting Publications 14(12): e15121",
    doi: "10.2903/sp.efsa.2017.e15121",
  }),
  article({
    identifier: "efsa-fats-2010",
    title:
      "Scientific Opinion on Dietary Reference Values for fats, including saturated fatty acids, polyunsaturated fatty acids, monounsaturated fatty acids, trans fatty acids, and cholesterol",
    authors: "EFSA Panel on Dietetic Products, Nutrition, and Allergies (NDA)",
    year: 2010,
    publication: "EFSA Journal 8(3): 1461",
    doi: "10.2903/j.efsa.2010.1461",
  }),
  article({
    identifier: "academy-nutrition-dietetics-vegetarian-2016",
    title: "Position of the Academy of Nutrition and Dietetics: Vegetarian Diets",
    authors: "Melina V, Craig W, Levin S",
    year: 2016,
    publication: "Journal of the Academy of Nutrition and Dietetics 116(12): 1970–1980",
    doi: "10.1016/j.jand.2016.09.025",
  }),
  article({
    identifier: "issn-protein-2017",
    title: "International Society of Sports Nutrition Position Stand: Protein and Exercise",
    authors: "Jäger R, Kerksick CM, Campbell BI, et al.",
    year: 2017,
    publication: "Journal of the International Society of Sports Nutrition 14: 20",
    doi: "10.1186/s12970-017-0177-8",
  }),
  article({
    identifier: "morton-protein-2018",
    title:
      "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
    authors: "Morton RW, Murphy KT, McKellar SR, et al.",
    year: 2018,
    publication: "British Journal of Sports Medicine 52(6): 376–384",
    doi: "10.1136/bjsports-2017-097608",
  }),
  article({
    identifier: "acsm-nutrition-athletic-performance-2016",
    title:
      "American College of Sports Medicine Joint Position Statement: Nutrition and Athletic Performance (with the Academy of Nutrition and Dietetics and Dietitians of Canada)",
    authors: "Thomas DT, Erdman KA, Burke LM",
    year: 2016,
    publication: "Medicine & Science in Sports & Exercise 48(3): 543–568",
    doi: "10.1249/MSS.0000000000000852",
  }),
  article({
    identifier: "mifflin-st-jeor-1990",
    title: "A new predictive equation for resting energy expenditure in healthy individuals",
    authors: "Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO",
    year: 1990,
    publication: "The American Journal of Clinical Nutrition 51(2): 241–247",
    doi: "10.1093/ajcn/51.2.241",
  }),
  {
    identifier: "who-fao-unu-protein-2007",
    title:
      "Protein and Amino Acid Requirements in Human Nutrition: Report of a Joint WHO/FAO/UNU Expert Consultation (WHO Technical Report Series 935)",
    authors: "World Health Organization, Food and Agriculture Organization, United Nations University",
    year: 2007,
    publication: "WHO Technical Report Series 935",
    address: "https://iris.who.int/handle/10665/43411",
  },
  {
    identifier: "usda-food-data-central",
    title: "FoodData Central",
    authors: "U.S. Department of Agriculture, Agricultural Research Service",
    address: "https://fdc.nal.usda.gov/",
    consulted: CONSULTED,
  },
  {
    identifier: "insa-food-composition-table",
    title: "Tabela da Composição de Alimentos (PortFIR)",
    authors: "Instituto Nacional de Saúde Doutor Ricardo Jorge (INSA)",
    address: "https://portfir-insa.min-saude.pt/",
    consulted: CONSULTED,
  },
];

/**
 * Finds a source by its identifier, throwing for an unknown one.
 *
 * @example
 * findNutritionSource("mifflin-st-jeor-1990").title;
 */
export function findNutritionSource(identifier: string): NutritionSource {
  const source = NUTRITION_SOURCES.find((candidate) => candidate.identifier === identifier);
  if (source === undefined) throw new Error(`Unknown nutrition source "${identifier}".`);
  return source;
}
