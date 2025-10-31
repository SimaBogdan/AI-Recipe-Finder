export type Ingredient = { name: string; quantity: string; };

export type Recipe = {
  id: string;
  title: string;
  image?: string;
  readyInMinutes?: number;
  servings?: number;
  ingredients: Ingredient[];
  instructions: string[];
  nutrition?: { calories?: string };
};

export type AIRecipeResponse = { recipes: Recipe[] };
