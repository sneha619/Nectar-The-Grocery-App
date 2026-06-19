import { create } from 'zustand';
import type { Product } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils';

interface FavoriteState {
  favorites: Product[];

  // Computed
  isFavorite: (productId: string) => boolean;
  getFavoriteCount: () => number;

  // Actions
  toggleFavorite: (product: Product) => void;
  addFavorite: (product: Product) => void;
  removeFavorite: (productId: string) => void;
  clearFavorites: () => void;
  hydrate: () => void;
}

function persistFavorites(favorites: Product[]) {
  storage.set(STORAGE_KEYS.FAVORITES, favorites);
}

export const useFavoriteStore = create<FavoriteState>((set, get) => ({
  favorites: [],

  isFavorite: (productId) =>
    get().favorites.some((p) => p.id === productId),

  getFavoriteCount: () => get().favorites.length,

  toggleFavorite: (product) => {
    const { favorites } = get();
    const exists = favorites.some((p) => p.id === product.id);

    let updated: Product[];
    if (exists) {
      updated = favorites.filter((p) => p.id !== product.id);
    } else {
      updated = [...favorites, product];
    }

    set({ favorites: updated });
    persistFavorites(updated);
  },

  addFavorite: (product) => {
    const { favorites } = get();
    if (!favorites.some((p) => p.id === product.id)) {
      const updated = [...favorites, product];
      set({ favorites: updated });
      persistFavorites(updated);
    }
  },

  removeFavorite: (productId) => {
    const updated = get().favorites.filter((p) => p.id !== productId);
    set({ favorites: updated });
    persistFavorites(updated);
  },

  clearFavorites: () => {
    set({ favorites: [] });
    persistFavorites([]);
  },

  hydrate: () => {
    const favorites = storage.get<Product[]>(STORAGE_KEYS.FAVORITES);
    if (favorites && favorites.length > 0) {
      set({ favorites });
    }
  },
}));
