import type { MealPlan } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { Nutrients } from "@sharadox/nutrition-web-library/nutrient/type";
import type {
  CoverageState,
  MealsDone,
  NutrientCoverage,
  NutritionContext,
  WeekCoverage,
} from "@sharadox/nutrition-web-library/nutrient-coverage/type";
import type { NutrientTarget } from "@sharadox/nutrition-web-library/nutrition-target/type";
import type { NutritionDay } from "@sharadox/nutrition-web-library/nutrition-record/type";
import { findFood } from "@sharadox/nutrition-web-library/food-find";
import {
  addNutrients,
  foodNutrients,
  scaleNutrients,
  servingNutrients,
} from "@sharadox/nutrition-web-library/nutrient-sum";
import { findRecipe } from "@sharadox/nutrition-web-library/recipe-find";

const DAY_MILLISECONDS = 86_400_000;

function dayNumber(date: string): number {
  return Date.parse(`${date}T00:00:00Z`) / DAY_MILLISECONDS;
}

function dateOf(number: number): string {
  return new Date(number * DAY_MILLISECONDS).toISOString().slice(0, 10);
}

/**
 * What a day's record adds up to: every meal marked done (its recipe's serving × servings eaten), plus the extras.
 *
 * @example
 * dayNutrients(day, { recipes, foods }).proteinGrams;
 */
export function dayNutrients(day: NutritionDay, context: NutritionContext): Nutrients {
  const meals = Object.values(day.meals)
    .filter((meal) => meal.done)
    .map((meal) =>
      scaleNutrients(servingNutrients(findRecipe(context.recipes, meal.recipe), context.foods), meal.servings),
    );
  const extras = Object.entries(day.extras ?? {}).map(([food, grams]) =>
    foodNutrients(findFood(context.foods, food), grams),
  );
  return addNutrients(...meals, ...extras);
}

function cover(nutrients: Nutrients, targets: readonly NutrientTarget[]): NutrientCoverage[] {
  return targets.map(({ nutrient, minimum, maximum, source, hardFromFood }) => {
    const amount = nutrients[nutrient] ?? 0;
    const state: CoverageState =
      minimum !== undefined && amount < minimum
        ? "below"
        : maximum !== undefined && amount > maximum
          ? "above"
          : "within";
    const reference = (minimum ?? maximum) as number;
    return {
      nutrient,
      amount,
      ...(minimum === undefined ? {} : { minimum }),
      ...(maximum === undefined ? {} : { maximum }),
      share: amount / reference,
      state,
      source,
      ...(hardFromFood === true ? { hardFromFood } : {}),
    };
  });
}

/**
 * Each target's nutrient on one day: the amount, its share of the target and whether it is below, within or above
 * (the maximum respected).
 *
 * @example
 * dayCoverage(day, { recipes, foods }, targets).filter((item) => item.state === "below");
 */
export function dayCoverage(
  day: NutritionDay,
  context: NutritionContext,
  targets: readonly NutrientTarget[],
): NutrientCoverage[] {
  return cover(dayNutrients(day, context), targets);
}

/**
 * The average day over the given days (each recorded day counts once; none gives zeros).
 *
 * @example
 * averageCoverage(lastSevenDays, { recipes, foods }, targets);
 */
export function averageCoverage(
  days: readonly NutritionDay[],
  context: NutritionContext,
  targets: readonly NutrientTarget[],
): NutrientCoverage[] {
  const total = addNutrients(...days.map((day) => dayNutrients(day, context)));
  return cover(days.length === 0 ? total : scaleNutrients(total, 1 / days.length), targets);
}

/**
 * The average coverage of each week (Monday to Sunday) that has records, oldest first.
 *
 * @example
 * weekCoverage(days, { recipes, foods }, targets).map((week) => week.weekStart);
 */
export function weekCoverage(
  days: readonly NutritionDay[],
  context: NutritionContext,
  targets: readonly NutrientTarget[],
): WeekCoverage[] {
  const weeks = new Map<string, NutritionDay[]>();
  for (const day of days) {
    const number = dayNumber(day.date);
    // Day 0 (1970-01-01) was a Thursday: (number + 3) % 7 is 0 on Mondays.
    const weekStart = dateOf(number - ((number + 3) % 7));
    weeks.set(weekStart, [...(weeks.get(weekStart) ?? []), day]);
  }
  return [...weeks.entries()]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([weekStart, list]) => ({ weekStart, days: list.length, coverage: averageCoverage(list, context, targets) }));
}

/**
 * How many of the plan's meal slots a day has done.
 *
 * @example
 * mealsDone(day, mealPlan); // { done: 3, total: 5 }
 */
export function mealsDone(day: NutritionDay, mealPlan: MealPlan): MealsDone {
  const done = mealPlan.slots.filter((slot) => day.meals[slot.identifier]?.done === true).length;
  return { done, total: mealPlan.slots.length };
}

function streak(days: readonly NutritionDay[], today: string, complete: (day: NutritionDay) => boolean): number {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const isComplete = (number: number) => {
    const day = byDate.get(dateOf(number));
    return day !== undefined && complete(day);
  };
  let number = dayNumber(today);
  // Today still in progress doesn't break the streak: count from yesterday.
  if (!isComplete(number)) number -= 1;
  let count = 0;
  while (isComplete(number)) {
    count += 1;
    number -= 1;
  }
  return count;
}

/**
 * Days in a row, back from `today` (`yyyy-mm-dd`), with every meal slot of the plan done. An unfinished today
 * doesn't break it.
 *
 * @example
 * coverageStreak(days, mealPlan, "2026-12-27"); // 4
 */
export function coverageStreak(days: readonly NutritionDay[], mealPlan: MealPlan, today: string): number {
  return streak(days, today, (day) => {
    const { done, total } = mealsDone(day, mealPlan);
    return done === total;
  });
}

/**
 * Days in a row, back from `today`, with a daily habit done. An unfinished today doesn't break it.
 *
 * @example
 * habitStreak(days, "vitamin-b12", "2026-12-27");
 */
export function habitStreak(days: readonly NutritionDay[], identifier: string, today: string): number {
  return streak(days, today, (day) => day.habits[identifier] === true);
}
