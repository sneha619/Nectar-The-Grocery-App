import { create } from 'zustand';
import type { Order } from '@/types';
import { storage } from '@/utils';

interface OrderState {
  orders: Order[];
  addOrder: (order: Order) => void;
  hydrate: () => void;
}

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  addOrder: (order) => {
    const updated = [order, ...get().orders];
    storage.set('freshkart_orders', updated);
    set({ orders: updated });
  },
  hydrate: () => {
    const saved = storage.get<Order[]>('freshkart_orders');
    if (saved) {
      set({ orders: saved });
    }
  },
}));
