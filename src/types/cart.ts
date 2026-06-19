import type { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartSummary {
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  itemCount: number;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minOrderAmount: number;
  maxDiscount: number;
}
