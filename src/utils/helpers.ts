import { APP_CONFIG } from '@/constants/theme';
import type { CartItem, CartSummary } from '@/types';

/**
 * Calculate the complete cart summary.
 */
export function calculateCartSummary(
  items: CartItem[],
  couponDiscount: number = 0
): CartSummary {
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee =
    subtotal >= APP_CONFIG.freeDeliveryThreshold ? 0 : APP_CONFIG.deliveryFee;
  const discount = couponDiscount > 0 ? (subtotal * couponDiscount) / 100 : 0;
  const total = subtotal + deliveryFee - discount;

  return {
    subtotal,
    deliveryFee,
    discount,
    total: Math.max(total, 0),
    itemCount,
  };
}

/**
 * Simulate an async API call with configurable delay.
 */
export function simulateApi<T>(data: T, shouldFail: boolean = false): Promise<T> {
  const delay =
    APP_CONFIG.apiDelay.min +
    Math.random() * (APP_CONFIG.apiDelay.max - APP_CONFIG.apiDelay.min);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Simulated API error'));
      } else {
        resolve(data);
      }
    }, delay);
  });
}

/**
 * Get a greeting based on the time of day.
 */
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

/**
 * Storage wrapper with JSON serialization.
 */
export const storage = {
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : null;
    } catch {
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.error(`Failed to save to localStorage: ${key}`);
    }
  },

  remove(key: string): void {
    localStorage.removeItem(key);
  },

  clear(): void {
    localStorage.clear();
  },
};

/** LocalStorage keys used by the app */
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'freshkart_token',
  USER: 'freshkart_user',
  CART: 'freshkart_cart',
  FAVORITES: 'freshkart_favorites',
  ONBOARDING_SEEN: 'freshkart_onboarding_seen',
} as const;
