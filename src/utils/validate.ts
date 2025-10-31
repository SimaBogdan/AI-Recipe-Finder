import { z } from 'zod';

export const IngredientSchema = z.object({
  name: z.string().min(1),
  quantity: z.string().min(1)
});

export const RecipeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  image: z.string().url().optional(),
  readyInMinutes: z.number().int().positive().optional(),
  servings: z.number().int().positive().optional(),
  ingredients: z.array(IngredientSchema).min(1),
  instructions: z.array(z.string().min(1)).min(1),
  nutrition: z.object({ calories: z.string().optional() }).optional()
});

export const AIResponseSchema = z.object({ recipes: z.array(RecipeSchema).min(1) });
