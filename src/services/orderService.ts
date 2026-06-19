import { apiPost } from './api';
import type { Order, PaymentDetails } from '@/types';
import type { CartItem } from '@/types';
import { generateId } from '@/utils';

export interface PlaceOrderPayload {
  items: CartItem[];
  addressId: string;
  payment: PaymentDetails;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

export async function placeOrder(payload: PlaceOrderPayload): Promise<Order> {
  const mockOrder: Order = {
    id: `ORD-${generateId()}`,
    items: payload.items,
    subtotal: payload.subtotal,
    deliveryFee: payload.deliveryFee,
    discount: payload.discount,
    total: payload.total,
    status: 'confirmed',
    address: {
      id: payload.addressId,
      label: 'Home',
      street: '123 Maple Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      isDefault: true,
    },
    paymentMethod: payload.payment.method,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
  };

  const response = await apiPost<Order, PlaceOrderPayload>(
    '/orders',
    payload,
    mockOrder
  );
  return response.data;
}

export async function getOrders(): Promise<Order[]> {
  // Return empty array initially — will be populated as orders are placed
  const response = await apiPost<Order[]>('/orders/list', {}, []);
  return response.data;
}

export async function getOrderById(id: string): Promise<Order | null> {
  void id;
  // In real app, fetch specific order
  return null;
}
