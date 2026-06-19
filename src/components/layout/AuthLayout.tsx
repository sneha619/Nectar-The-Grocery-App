import { Outlet, Navigate } from 'react-router-dom';
import { useAuthStore } from '@/stores';
import { ROUTES, APP_CONFIG } from '@/constants';

export function AuthLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left decorative panel — desktop only */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary-dark items-center justify-center p-12">
        <div className="max-w-md text-center">
          <div className="text-6xl mb-6">🥕</div>
          <h1 className="text-4xl font-bold text-white mb-4">{APP_CONFIG.name}</h1>
          <p className="text-lg text-white/80 leading-relaxed">
            {APP_CONFIG.tagline}. Fresh produce, dairy, bakery, and more — delivered
            right to your doorstep.
          </p>
        </div>
      </div>

      {/* Right auth form panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
