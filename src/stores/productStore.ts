import { create } from 'zustand';
import type { Product, Category, ProductFilters } from '@/types';
import * as productServiceModule from '@/services/productService';

interface ProductState {
  products: Product[];
  categories: Category[];
  exclusiveOffers: Product[];
  bestSelling: Product[];
  selectedProduct: Product | null;
  filters: ProductFilters;
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchProducts: (filters?: ProductFilters) => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchExclusiveOffers: () => Promise<void>;
  fetchBestSelling: () => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  setFilters: (filters: ProductFilters) => void;
  resetFilters: () => void;
  clearSelectedProduct: () => void;
}

const defaultFilters: ProductFilters = {};

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  categories: [],
  exclusiveOffers: [],
  bestSelling: [],
  selectedProduct: null,
  filters: defaultFilters,
  isLoading: false,
  error: null,

  fetchProducts: async (filters) => {
    set({ isLoading: true, error: null });
    try {
      const appliedFilters = filters ?? get().filters;
      const products = await productServiceModule.getProducts(appliedFilters);
      set({ products, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to fetch products',
        isLoading: false,
      });
    }
  },

  fetchCategories: async () => {
    try {
      const categories = await productServiceModule.getCategories();
      set({ categories });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to fetch categories',
      });
    }
  },

  fetchExclusiveOffers: async () => {
    try {
      const exclusiveOffers = await productServiceModule.getExclusiveOffers();
      set({ exclusiveOffers });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to fetch offers',
      });
    }
  },

  fetchBestSelling: async () => {
    try {
      const bestSelling = await productServiceModule.getBestSelling();
      set({ bestSelling });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to fetch best sellers',
      });
    }
  },

  fetchProductById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const product = await productServiceModule.getProductById(id);
      set({ selectedProduct: product, isLoading: false });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Failed to fetch product',
        isLoading: false,
      });
    }
  },

  setFilters: (filters) => set({ filters }),

  resetFilters: () => set({ filters: defaultFilters }),

  clearSelectedProduct: () => set({ selectedProduct: null }),
}));
