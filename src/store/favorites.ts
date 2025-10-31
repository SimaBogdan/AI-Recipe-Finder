import { create } from 'zustand';
import type { Recipe } from '../types';

type FavState = {
  favorites: Record<string, Recipe>;
  add: (recipe: Recipe) => void;
  remove: (id: string) => void;
};

export const useFavorites = create<FavState>((set) => ({
  favorites: {},
  add: (recipe) => set((s) => ({ favorites: { ...s.favorites, [recipe.id]: recipe } })),
  remove: (id) => set((s) => {
    const { [id]: _, ...rest } = s.favorites;
    return { favorites: rest };
  }),
}));
