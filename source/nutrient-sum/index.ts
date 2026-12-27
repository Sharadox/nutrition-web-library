import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { FoodLookup } from "@sharadox/nutrition-web-library/food-find/type";
import type { NutrientName, Nutrients } from "@sharadox/nutrition-web-library/nutrient/type";
import type { RecipeNutrientOptions } from "@sharadox/nutrition-web-library/nutrient-sum/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import { findFood } from "@sharadox/nutrition-web-library/food-find";

/**
 * Multiplies every amount by a factor.
 *
 * @example
 * scaleNutrients({ proteinGrams: 4 }, 0.5); // { proteinGrams: 2 }
 */
export function scaleNutrients(nutrients: Nutrients, factor: number): Nutrients {
  const result: Partial<Record<NutrientName, number>> = {};
  for (const [name, amount] of Object.entries(nutrients) as [NutrientName, number][]) result[name] = amount * factor;
  return result;
}

/**
 * Adds amounts of nutrients together; a nutrient missing from one counts as zero there.
 *
 * @example
 * addNutrients({ proteinGrams: 1 }, { proteinGrams: 2, fiberGrams: 3 }); // { proteinGrams: 3, fiberGrams: 3 }
 */
export function addNutrients(...list: readonly Nutrients[]): Nutrients {
  const result: Partial<Record<NutrientName, number>> = {};
  for (const nutrients of list) {
    for (const [name, amount] of Object.entries(nutrients) as [NutrientName, number][]) {
      result[name] = (result[name] ?? 0) + amount;
    }
  }
  return result;
}

/**
 * The nutrients in a weight of a food, from its amounts per 100 grams.
 *
 * @example
 * foodNutrients(oats, 50); // half of oats.per100Grams
 */
export function foodNutrients(food: Food, grams: number): Nutrients {
  return scaleNutrients(food.per100Grams, grams / 100);
}

/**
 * The nutrients of a recipe's whole batch (every serving together). Optional ingredients are left out unless
 * `includeOptional` is set; an ingredient naming an unknown food throws.
 *
 * @example
 * recipeNutrients(porridge, foods); // the batch
 * recipeNutrients(porridge, foods, { includeOptional: true }); // with the optional toppings
 */
export function recipeNutrients(recipe: Recipe, foods: FoodLookup, options: RecipeNutrientOptions = {}): Nutrients {
  const parts = recipe.ingredients
    .filter((ingredient) => options.includeOptional === true || ingredient.optional !== true)
    .map((ingredient) =>
      foodNutrients(findFood(foods, ingredient.food, `The recipe "${recipe.identifier}"`), ingredient.grams),
    );
  return addNutrients(...parts);
}

/**
 * The nutrients of one serving: the batch divided by its servings.
 *
 * @example
 * servingNutrients(porridge, foods).proteinGrams;
 */
export function servingNutrients(recipe: Recipe, foods: FoodLookup, options: RecipeNutrientOptions = {}): Nutrients {
  return scaleNutrients(recipeNutrients(recipe, foods, options), 1 / recipe.servings);
}
