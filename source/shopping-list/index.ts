import type { FoodCategory } from "@sharadox/nutrition-web-library/food/type";
import type { NutritionContext } from "@sharadox/nutrition-web-library/nutrient-coverage/type";
import type {
  ShoppingItem,
  ShoppingList,
  ShoppingListOptions,
  ShoppingMeal,
} from "@sharadox/nutrition-web-library/shopping-list/type";
import { findFood } from "@sharadox/nutrition-web-library/food-find";
import { findRecipe } from "@sharadox/nutrition-web-library/recipe-find";

/** The order of the list, roughly the order of a shop's aisles for a plant-based basket. */
const CATEGORY_ORDER: readonly FoodCategory[] = [
  "legume",
  "soy",
  "grain",
  "vegetable",
  "fruit",
  "seed",
  "nut",
  "cacao",
  "drink",
  "condiment",
];

/**
 * What to buy for `days` days of the given meals (each a recipe and the servings eaten a day): every food's total
 * grams and portions, grouped by category, with the plan's additions (`usual: false`) listed apart.
 *
 * @example
 * shoppingList(dayPlanFor(mealPlan, today), 7, { recipes, foods }).groups;
 */
export function shoppingList(
  meals: readonly ShoppingMeal[],
  days: number,
  context: NutritionContext,
  options: ShoppingListOptions = {},
): ShoppingList {
  const grams = new Map<string, number>();
  for (const meal of meals) {
    const recipe = findRecipe(context.recipes, meal.recipe);
    for (const ingredient of recipe.ingredients) {
      if (ingredient.optional === true && options.includeOptional !== true) continue;
      findFood(context.foods, ingredient.food, `The recipe "${recipe.identifier}"`);
      const amount = (ingredient.grams * meal.servings * days) / recipe.servings;
      grams.set(ingredient.food, (grams.get(ingredient.food) ?? 0) + amount);
    }
  }
  const items = [...grams.entries()].map(([identifier, total]) => {
    const food = findFood(context.foods, identifier);
    const item: ShoppingItem = {
      food: identifier,
      grams: Math.ceil(total),
      portions: Math.round((total / food.portion.grams) * 10) / 10,
      usual: food.usual,
    };
    return { category: food.category, item };
  });
  const groups = CATEGORY_ORDER.map((category) => ({
    category,
    items: items
      .filter((entry) => entry.category === category)
      .map((entry) => entry.item)
      .sort((first, second) => second.grams - first.grams),
  })).filter((group) => group.items.length > 0);
  return {
    days,
    groups,
    additions: items.filter((entry) => !entry.item.usual).map((entry) => entry.item.food),
  };
}
