# @sharadox/nutrition-web-library

Plant-based nutrition planning in TypeScript: foods and recipes with their nutrients, daily energy and nutrient
targets with their sources, Easy or Special meal choices, checklists of what was eaten, nutrient coverage, streaks
and shopping lists. Generic and unbranded: the content (foods, recipes, a meal plan) comes from the application
using it.

> **This isn't medical advice.** The targets are population references for healthy adults, computed from published
> sources. A doctor or a registered dietitian, and a blood test, know a person better than any formula.

## Install

```sh
pnpm add @sharadox/nutrition-web-library
```

Every module is its own import path (`@sharadox/nutrition-web-library/<module>`), and its types are at
`@sharadox/nutrition-web-library/<module>/type`. No configuration; no React needed.

## The types

| Path                    | Types                                                           |
| ----------------------- | --------------------------------------------------------------- |
| `nutrient/type`         | `NutrientName` (27 nutrients), `Nutrients` (missing = 0)        |
| `picture/type`          | `Picture` (drawing, credited photo, or none)                    |
| `food/type`             | `Food` (nutrients per 100 g as eaten), `FoodCategory`           |
| `recipe/type`           | `Recipe`, `Ingredient`, `RecipeStyle` (`easy` or `special`)     |
| `meal-plan/type`        | `MealPlan`, `MealSlot` (Easy and Special choices), `DailyHabit` |
| `nutrition-target/type` | `NutritionProfile`, `NutrientTarget`, `NutritionTargets`        |
| `nutrition-record/type` | `NutritionDay`, `MealRecord`                                    |

Text is `Translated<Locale>` from `@sharadox/internationalization-web-library/locale/type`.

## API

### `nutrient-sum`

```ts
import {
  addNutrients,
  foodNutrients,
  recipeNutrients,
  scaleNutrients,
  servingNutrients,
} from "@sharadox/nutrition-web-library/nutrient-sum";

foodNutrients(oats, 50); // the nutrients in 50 g of oats
addNutrients({ proteinGrams: 1 }, { proteinGrams: 2, fiberGrams: 3 }); // { proteinGrams: 3, fiberGrams: 3 }
scaleNutrients({ proteinGrams: 4 }, 0.5); // { proteinGrams: 2 }
recipeNutrients(porridge, foods); // the whole batch, optional ingredients left out
recipeNutrients(porridge, foods, { includeOptional: true }); // with them
servingNutrients(porridge, foods); // one serving: the batch ÷ servings
```

`foods` is a list of `Food` or an index from `foodIndex`. An ingredient naming an unknown food throws
`The recipe "porridge" uses the unknown food "oats".`

### `food-find` and `recipe-find`

```ts
import { findFood, foodIndex } from "@sharadox/nutrition-web-library/food-find";
import { findRecipe } from "@sharadox/nutrition-web-library/recipe-find";

const index = foodIndex(foods); // throws when two foods share an identifier
findFood(index, "tofu"); // throws `Unknown food "tofu".` when missing
findRecipe(recipes, "porridge"); // throws `Unknown recipe "porridge".` when missing
```

### `nutrient-unit`

```ts
import {
  NUTRIENT_NAMES,
  NUTRIENT_TITLES,
  NUTRIENT_UNITS,
  formatNutrient,
  nutrientUnit,
} from "@sharadox/nutrition-web-library/nutrient-unit";

nutrientUnit("vitaminB12Micrograms"); // { unit: "µg", decimals: 1 }
formatNutrient("proteinGrams", 112.34, "pt-PT"); // "112,3 g"
formatNutrient("energyKilocalories", 2850, "en-US"); // "2,850 kcal"
NUTRIENT_TITLES.fiberGrams; // { en: "Fiber", pt: "Fibra" }
NUTRIENT_NAMES; // every nutrient, in display order
```

Units: `kcal` for energy, then `g`, `mg` or `µg` as the name ends. Decimals: 0 for energy and the larger
milligram and microgram amounts, 1 for grams, iron, zinc and vitamins D, B12 and E, 2 for lysine and riboflavin.

### `nutrition-target`

```ts
import { ageAt, dailyEnergy, nutritionTargets, restingEnergy } from "@sharadox/nutrition-web-library/nutrition-target";

const profile = {
  birthDate: "1990-01-15",
  sex: "male",
  heightCentimeters: 180,
  weightKilograms: 70,
  activityFactor: 1.4,
  trainingKilocalories: 400,
  goal: "maintain",
  diet: "vegan",
} as const;

ageAt(profile.birthDate, "2026-12-27"); // 36
restingEnergy(profile, "2026-12-27");
dailyEnergy(profile, "2026-12-27");
nutritionTargets(profile, "2026-12-27"); // { restingKilocalories, dailyKilocalories, targets }
```

`today` is a parameter (`yyyy-mm-dd`), so results never depend on the clock. Targets are rounded to each
nutrient's display decimals. Adults only: under 19 throws.

### `nutrient-note`

```ts
import { NUTRIENT_NOTES, nutrientNote } from "@sharadox/nutrition-web-library/nutrient-note";

nutrientNote("vitaminDMicrograms"); // { en: "Mostly made by the skin in sunlight; …", pt: "…" }
```

Notes in English and European Portuguese for the targets that need context (B12, vitamin D, EPA and DHA, ALA,
iron, zinc, iodine, calcium, fiber, lysine).

### `nutrition-source`

```ts
import { NUTRITION_SOURCES, findNutritionSource } from "@sharadox/nutrition-web-library/nutrition-source";

findNutritionSource("mifflin-st-jeor-1990"); // { title, authors, year, publication, doi, address }
```

Every `NutrientTarget.source` is an identifier of this list (a test checks it), and foods name theirs too
(`usda-food-data-central`, `insa-food-composition-table`).

### `nutrient-coverage`

```ts
import {
  averageCoverage,
  coverageStreak,
  dayCoverage,
  dayNutrients,
  habitStreak,
  mealsDone,
  weekCoverage,
} from "@sharadox/nutrition-web-library/nutrient-coverage";

const context = { recipes, foods };
dayNutrients(day, context); // meals marked done (serving × servings eaten) plus the extras
dayCoverage(day, context, targets); // [{ nutrient, amount, minimum, maximum, share, state, source, hardFromFood }]
averageCoverage(days, context, targets); // the average day
weekCoverage(days, context, targets); // [{ weekStart: "2026-12-21", days: 5, coverage }], weeks from Monday
mealsDone(day, mealPlan); // { done: 3, total: 5 }
coverageStreak(days, mealPlan, "2026-12-27"); // days in a row with every slot done
habitStreak(days, "vitamin-b12", "2026-12-27"); // days in a row with the habit done
```

`state` is `below` (under the minimum), `above` (over the maximum) or `within`. `share` is the amount over the
minimum (or over the maximum when there is only one). Streaks count back from `today`; an unfinished today doesn't
break them.

### `meal-choice`

```ts
import { choicesFor, dayPlanFor, defaultRecipeFor } from "@sharadox/nutrition-web-library/meal-choice";

defaultRecipeFor(breakfast); // the slot's first Easy recipe
choicesFor(dinner, "special", recipes); // the Special choices, as recipes
dayPlanFor(mealPlan, todayRecord); // [{ slot, recipe, servings, done, chosen }]: the record's choice, else the default
```

### `shopping-list`

```ts
import { shoppingList } from "@sharadox/nutrition-web-library/shopping-list";

shoppingList(dayPlanFor(mealPlan), 7, { recipes, foods });
// { days: 7, groups: [{ category: "legume", items: [{ food, grams, portions, usual }] }, …], additions: ["lentils"] }
```

Grams are rounded up, portions to one decimal; groups go legume, soy, grain, vegetable, fruit, seed, nut, cacao,
drink, condiment, the largest amounts first. `additions` lists the foods the plan added (`usual: false`).
`{ includeOptional: true }` buys the optional ingredients too.

## The targets and where they come from

The primary set is the **Institute of Medicine's Dietary Reference Intakes** (now the National Academies), chosen
because they state the vegetarian adjustments. EFSA's values are close and serve where the IOM has none.

| Nutrient            | Target                                                                                                         | Source                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Resting energy      | 10 × kg + 6.25 × cm − 5 × age + 5 (men) or − 161 (women)                                                       | Mifflin et al. 1990                          |
| Daily energy        | resting × activity factor + training kcal; +250 gaining slowly (≈0.25 kg a week), −300 losing slowly; ±5% band | Mifflin et al. 1990                          |
| Protein             | ≥ 1.6 g/kg (profile can change it)                                                                             | ISSN 2017 (Jäger et al.); Morton et al. 2018 |
| Fat                 | 20–35% of energy                                                                                               | IOM 2005 (Acceptable Macronutrient Range)    |
| Saturated fat       | < 10% of energy                                                                                                | WHO Healthy Diet                             |
| Carbohydrate        | the energy left after protein and fat, never under 3 g/kg                                                      | ACSM, AND and DC 2016 (Thomas et al.)        |
| Fiber               | ≥ 14 g per 1000 kcal; no upper limit, see the note                                                             | IOM 2005                                     |
| Plant omega-3 (ALA) | ≥ 2 × the Adequate Intake (1.6 g men, 1.1 g women): a vegan suggestion                                         | Academy of Nutrition and Dietetics 2016      |
| EPA and DHA         | 250 mg, information only (`hardFromFood`)                                                                      | EFSA 2010                                    |
| Lysine              | ≥ 30 mg/kg                                                                                                     | WHO/FAO/UNU 2007                             |
| Iron                | 1.8 × the RDA (8 mg men and women over 50, 18 mg women 19–50); ≤ 45 mg                                         | IOM 2001                                     |
| Zinc                | 1.5 × the RDA (11 mg men, 8 mg women); ≤ 40 mg                                                                 | IOM 2001                                     |
| Calcium             | 1000 mg (1200 mg women over 50, men over 70); ≤ 2500 mg (2000 mg over 50)                                      | IOM 2011                                     |
| Magnesium           | 400/310 mg (19–30), 420/320 mg (31+), men/women                                                                | IOM 1997                                     |
| Potassium           | 3400 mg men, 2600 mg women                                                                                     | NASEM 2019                                   |
| Sodium              | < 2000 mg                                                                                                      | WHO Healthy Diet                             |
| Iodine              | 150 µg; ≤ 1100 µg                                                                                              | IOM 2001                                     |
| Selenium            | 55 µg; ≤ 400 µg                                                                                                | IOM 2000                                     |
| Vitamin C           | 90 mg men, 75 mg women; ≤ 2000 mg                                                                              | IOM 2000                                     |
| Vitamin D           | 15 µg (20 µg over 70); ≤ 100 µg; `hardFromFood`                                                                | IOM 2011                                     |
| Vitamin B12         | 2.4 µg; `hardFromFood`                                                                                         | IOM 1998                                     |
| Folate              | 400 µg                                                                                                         | IOM 1998                                     |
| Vitamin A           | 900 µg men, 700 µg women                                                                                       | IOM 2001                                     |
| Vitamin E           | 15 mg                                                                                                          | IOM 2000                                     |
| Vitamin K           | 120 µg men, 90 µg women                                                                                        | IOM 2001                                     |
| Riboflavin          | 1.3 mg men, 1.1 mg women                                                                                       | IOM 1998                                     |
| Choline             | 550 mg men, 425 mg women; ≤ 3500 mg                                                                            | IOM 1998                                     |

Upper limits are set only where they apply to food: the IOM limits for magnesium, folate, vitamin A (preformed
retinol) and vitamin E concern supplements and fortified foods, so they aren't maximums here. Sugars have no target:
the WHO limit is on free sugars, and a food's sugars include fruit's.

## What's hard from vegan food alone

Honest notes, shown as information rather than pressure (`hardFromFood` and `nutrient-note`):

- **Vitamin B12:** plants don't provide it reliably; a supplement or fortified foods are needed.
- **Vitamin D:** made mostly by the skin in sunlight; few foods have it, and winter sun in Portugal makes much less.
  A blood test is the best guide.
- **EPA and DHA:** almost only in fish and algae. The body makes a little from ALA, which is why ALA's target is
  doubled; algae oil is the plant source of EPA and DHA themselves.
- **Iodine:** plant foods have little, depending on the soil; iodized salt in small amounts or a little seaweed are
  the usual sources.
- **Iron and zinc:** reachable from food, but absorbed less, hence the higher targets; vitamin C with meals helps iron.
- **Calcium:** reachable with calcium-set tofu, fortified drinks and sesame; spinach's calcium is barely absorbed.

## Sources

`NUTRITION_SOURCES` holds the full list, with DOIs checked against Crossref: the WHO Healthy Diet fact sheet; the IOM
Dietary Reference Intakes (2006 guide, and the 1997, 1998, 2000, 2001, 2005 and 2011 reports, the 2019 sodium and
potassium report); the NIH Office of Dietary Supplements fact sheets (iron, zinc, iodine, calcium, vitamin D, vitamin
B12, omega-3); EFSA's Dietary Reference Values summary (2017, updated 2019) and its 2010 opinion on fats; the Academy
of Nutrition and Dietetics' 2016 position on vegetarian diets; the ISSN 2017 protein position stand; Morton et al.
2018; the ACSM, AND and DC 2016 statement on nutrition and athletic performance; Mifflin et al. 1990; the WHO/FAO/UNU
2007 protein and amino acid report; USDA FoodData Central; and INSA's Portuguese food composition table (PortFIR).

## License

Sharadox Open Source License (Licença de Código Aberto Sharadox): see [LICENSE.md](LICENSE.md).
