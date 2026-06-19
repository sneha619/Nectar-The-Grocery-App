import { Outlet, Navigate } from 'react-router-dom';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { ToastContainer } from '@/components/ui';
import { useAuthStore, useAppStore } from '@/stores';
import { ROUTES } from '@/constants';

export function MainLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const hasSeenOnboarding = useAppStore((s) => s.hasSeenOnboarding);

  if (!hasSeenOnboarding) {
    return <Navigate to={ROUTES.ONBOARDING} replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 pb-20 lg:pb-0">
        <Outlet />
      </main>

      <MobileNav />
      <ToastContainer />
    </div>
  );
}
