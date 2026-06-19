import { create } from 'zustand';
import type { User, Address } from '@/types';
import { storage, STORAGE_KEYS } from '@/utils';
import * as authServiceModule from '@/services/authService';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  selectedAddressId: string | null;

  // Actions
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  clearError: () => void;
  hydrate: () => void;
  setSelectedAddressId: (id: string) => void;
  addAddress: (address: Address) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  selectedAddressId: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authServiceModule.login({ email, password });
      storage.set(STORAGE_KEYS.AUTH_TOKEN, response.token);
      storage.set(STORAGE_KEYS.USER, response.user);
      
      const defaultId = response.user.defaultAddressId ?? response.user.addresses[0]?.id ?? null;
      storage.set('freshkart_selected_address_id', defaultId);

      set({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
        selectedAddressId: defaultId,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Login failed',
        isLoading: false,
      });
    }
  },

  register: async (email, password, displayName) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authServiceModule.register({ email, password, displayName });
      storage.set(STORAGE_KEYS.AUTH_TOKEN, response.token);
      storage.set(STORAGE_KEYS.USER, response.user);

      const defaultId = response.user.defaultAddressId ?? response.user.addresses[0]?.id ?? null;
      storage.set('freshkart_selected_address_id', defaultId);

      set({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
        selectedAddressId: defaultId,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'Registration failed',
        isLoading: false,
      });
    }
  },

  logout: () => {
    storage.remove(STORAGE_KEYS.AUTH_TOKEN);
    storage.remove(STORAGE_KEYS.USER);
    storage.remove('freshkart_selected_address_id');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
      selectedAddressId: null,
    });
  },

  setUser: (user) => {
    storage.set(STORAGE_KEYS.USER, user);
    set({ user });
  },

  clearError: () => set({ error: null }),

  setSelectedAddressId: (id) => {
    storage.set('freshkart_selected_address_id', id);
    set({ selectedAddressId: id });
  },

  addAddress: (address) => {
    const user = get().user;
    if (!user) return;
    const updatedUser = {
      ...user,
      addresses: [...user.addresses, address],
    };
    get().setUser(updatedUser);
  },

  updateAddress: (id, updatedFields) => {
    const user = get().user;
    if (!user) return;
    const updatedUser = {
      ...user,
      addresses: user.addresses.map((addr) =>
        addr.id === id ? { ...addr, ...updatedFields } : addr
      ),
    };
    get().setUser(updatedUser);
  },

  deleteAddress: (id) => {
    const user = get().user;
    if (!user) return;
    let updatedAddresses = user.addresses.filter((addr) => addr.id !== id);
    let defaultId = user.defaultAddressId || '';

    if (defaultId === id) {
      defaultId = updatedAddresses[0]?.id ?? '';
      updatedAddresses = updatedAddresses.map((addr, idx) => ({
        ...addr,
        isDefault: idx === 0,
      }));
    }

    const updatedUser = {
      ...user,
      defaultAddressId: defaultId,
      addresses: updatedAddresses,
    };
    get().setUser(updatedUser);

    if (get().selectedAddressId === id) {
      get().setSelectedAddressId(defaultId);
    }
  },

  setDefaultAddress: (id) => {
    const user = get().user;
    if (!user) return;
    const updatedUser = {
      ...user,
      defaultAddressId: id,
      addresses: user.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    };
    get().setUser(updatedUser);
    get().setSelectedAddressId(id);
  },

  hydrate: () => {
    const token = storage.get<string>(STORAGE_KEYS.AUTH_TOKEN);
    const user = storage.get<User>(STORAGE_KEYS.USER);
    const selectedAddressId = storage.get<string>('freshkart_selected_address_id');
    if (token && user) {
      set({
        user,
        token,
        isAuthenticated: true,
        selectedAddressId: selectedAddressId || user.defaultAddressId || user.addresses[0]?.id || null,
      });
    }
  },
}));
