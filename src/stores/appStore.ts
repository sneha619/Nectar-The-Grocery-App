import { create } from 'zustand';
import type { Toast } from '@/types';
import { generateId } from '@/utils';
import { storage, STORAGE_KEYS } from '@/utils';

interface AppState {
  isAppReady: boolean;
  isMobileMenuOpen: boolean;
  hasSeenOnboarding: boolean;
  toasts: Toast[];
  searchQuery: string;
  locationArea: string;
  locationZone: string;

  // Actions
  setAppReady: (ready: boolean) => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
  setOnboardingSeen: () => void;
  setSearchQuery: (query: string) => void;
  setLocation: (area: string, zone: string) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  hydrate: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  isAppReady: false,
  isMobileMenuOpen: false,
  hasSeenOnboarding: false,
  toasts: [],
  searchQuery: '',
  locationArea: 'San Francisco',
  locationZone: 'CA',

  setAppReady: (ready) => set({ isAppReady: ready }),

  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  closeMobileMenu: () => set({ isMobileMenuOpen: false }),

  setOnboardingSeen: () => {
    storage.set(STORAGE_KEYS.ONBOARDING_SEEN, true);
    set({ hasSeenOnboarding: true });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setLocation: (area, zone) => {
    storage.set('freshkart_location_area', area);
    storage.set('freshkart_location_zone', zone);
    set({ locationArea: area, locationZone: zone });
  },

  addToast: (toast) => {
    const id = generateId();
    const newToast: Toast = { ...toast, id };
    set((state) => ({ toasts: [...state.toasts, newToast] }));

    // Auto-remove after duration
    const duration = toast.duration ?? 3000;
    setTimeout(() => {
      get().removeToast(id);
    }, duration);
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  hydrate: () => {
    const seen = storage.get<boolean>(STORAGE_KEYS.ONBOARDING_SEEN);
    const area = storage.get<string>('freshkart_location_area');
    const zone = storage.get<string>('freshkart_location_zone');
    set({
      hasSeenOnboarding: !!seen,
      locationArea: area || 'San Francisco',
      locationZone: zone || 'CA',
    });
  },
}));
