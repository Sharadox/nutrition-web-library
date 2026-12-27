import type { PlannedMeal } from "@sharadox/nutrition-web-library/meal-choice/type";
import type { MealPlan, MealSlot } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { NutritionDay } from "@sharadox/nutrition-web-library/nutrition-record/type";
import type { Recipe, RecipeStyle } from "@sharadox/nutrition-web-library/recipe/type";
import { findRecipe } from "@sharadox/nutrition-web-library/recipe-find";

/**
 * A slot's default recipe: its first Easy choice.
 *
 * @example
 * defaultRecipeFor(breakfast); // "oat-porridge"
 */
export function defaultRecipeFor(slot: MealSlot): string {
  const [first] = slot.easy;
  if (first === undefined) throw new Error(`The meal slot "${slot.identifier}" has no Easy recipe.`);
  return first;
}

/**
 * A slot's choices of one style (Easy or Special), as recipes, in the plan's order.
 *
 * @example
 * choicesFor(dinner, "special", recipes).map((recipe) => recipe.title.en);
 */
export function choicesFor<Locale extends string>(
  slot: MealSlot<Locale>,
  style: RecipeStyle,
  recipes: readonly Recipe<Locale>[],
): Recipe<Locale>[] {
  return slot[style].map((identifier) => findRecipe(recipes, identifier, `The meal slot "${slot.identifier}"`));
}

/**
 * A day's plan, slot by slot: the record's choice when there is one, else the slot's default (one serving, not done).
 *
 * @example
 * dayPlanFor(mealPlan, todayRecord).map((meal) => meal.recipe);
 */
export function dayPlanFor(mealPlan: MealPlan, record?: NutritionDay): PlannedMeal[] {
  return mealPlan.slots.map((slot) => {
    const meal = record?.meals[slot.identifier];
    return meal === undefined
      ? { slot: slot.identifier, recipe: defaultRecipeFor(slot), servings: 1, done: false, chosen: false }
      : { slot: slot.identifier, recipe: meal.recipe, servings: meal.servings, done: meal.done, chosen: true };
  });
}
