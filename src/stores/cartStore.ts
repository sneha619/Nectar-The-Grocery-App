import { create } from 'zustand';
import type { CartItem, Product, Coupon } from '@/types';
import { storage, STORAGE_KEYS, calculateCartSummary } from '@/utils';
import { APP_CONFIG } from '@/constants';

interface CartState {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  isLoading: boolean;

  // Computed (via getters)
  getItemCount: () => number;
  getSubtotal: () => number;
  getSummary: () => ReturnType<typeof calculateCartSummary>;
  getItemQuantity: (productId: string) => number;
  isInCart: (productId: string) => boolean;

  // Actions
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  clearCart: () => void;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  hydrate: () => void;
}

function persistCart(items: CartItem[]) {
  storage.set(STORAGE_KEYS.CART, items);
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  appliedCoupon: null,
  isLoading: false,

  getItemCount: () =>
    get().items.reduce((sum, item) => sum + item.quantity, 0),

  getSubtotal: () =>
    get().items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),

  getSummary: () => {
    const { items, appliedCoupon } = get();
    return calculateCartSummary(items, appliedCoupon?.discountPercent);
  },

  getItemQuantity: (productId) => {
    const item = get().items.find((i) => i.product.id === productId);
    return item?.quantity ?? 0;
  },

  isInCart: (productId) =>
    get().items.some((i) => i.product.id === productId),

  addItem: (product) => {
    const { items } = get();
    const existing = items.find((i) => i.product.id === product.id);

    let updatedItems: CartItem[];
    if (existing) {
      updatedItems = items.map((i) =>
        i.product.id === product.id
          ? { ...i, quantity: Math.min(i.quantity + 1, APP_CONFIG.maxCartQuantity) }
          : i
      );
    } else {
      updatedItems = [...items, { product, quantity: 1 }];
    }

    set({ items: updatedItems });
    persistCart(updatedItems);
  },

  removeItem: (productId) => {
    const updatedItems = get().items.filter((i) => i.product.id !== productId);
    set({ items: updatedItems });
    persistCart(updatedItems);
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }

    const updatedItems = get().items.map((i) =>
      i.product.id === productId
        ? { ...i, quantity: Math.min(quantity, APP_CONFIG.maxCartQuantity) }
        : i
    );
    set({ items: updatedItems });
    persistCart(updatedItems);
  },

  incrementItem: (productId) => {
    const item = get().items.find((i) => i.product.id === productId);
    if (item && item.quantity < APP_CONFIG.maxCartQuantity) {
      get().updateQuantity(productId, item.quantity + 1);
    }
  },

  decrementItem: (productId) => {
    const item = get().items.find((i) => i.product.id === productId);
    if (item) {
      get().updateQuantity(productId, item.quantity - 1);
    }
  },

  clearCart: () => {
    set({ items: [], appliedCoupon: null });
    persistCart([]);
  },

  applyCoupon: (coupon) => set({ appliedCoupon: coupon }),

  removeCoupon: () => set({ appliedCoupon: null }),

  hydrate: () => {
    const items = storage.get<CartItem[]>(STORAGE_KEYS.CART);
    if (items && items.length > 0) {
      set({ items });
    }
  },
}));
