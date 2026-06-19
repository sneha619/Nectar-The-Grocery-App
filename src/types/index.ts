export type { Product, NutritionFact, Category, Banner, ProductFilters } from './product';
export type { User, Address, AuthCredentials, RegisterPayload, AuthResponse } from './user';
export type { CartItem, CartSummary, Coupon } from './cart';
export type { Order, OrderStatus, PaymentMethod, PaymentDetails } from './order';

/** Generic API response wrapper */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

/** Pagination metadata */
export interface PaginationMeta {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

/** Paginated API response */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: PaginationMeta;
}

/** Toast notification */
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
