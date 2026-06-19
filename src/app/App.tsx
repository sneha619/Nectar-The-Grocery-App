import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { useAuthStore, useCartStore, useFavoriteStore, useAppStore, useOrderStore } from '@/stores';
import { Splash } from '@/features/auth';

export function App() {
  const hydrateAuth = useAuthStore((s) => s.hydrate);
  const hydrateCart = useCartStore((s) => s.hydrate);
  const hydrateFav = useFavoriteStore((s) => s.hydrate);
  const hydrateApp = useAppStore((s) => s.hydrate);
  const hydrateOrders = useOrderStore((s) => s.hydrate);
  const setAppReady = useAppStore((s) => s.setAppReady);

  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Hydrate all stores from localStorage on mount
    hydrateAuth();
    hydrateCart();
    hydrateFav();
    hydrateApp();
    hydrateOrders();
    setAppReady(true);

    // Show splash for 2 seconds
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [hydrateAuth, hydrateCart, hydrateFav, hydrateApp, setAppReady]);

  if (showSplash) {
    return <Splash />;
  }

  return <RouterProvider router={router} />;
}
export default App;
