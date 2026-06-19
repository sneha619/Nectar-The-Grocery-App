import { Link, useNavigate } from 'react-router-dom';
import { MapPin, ShoppingCart } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useCartStore, useAuthStore, useAppStore } from '@/stores';
import { SearchBar } from '@/components/ui';
import { useIsDesktop } from '@/hooks';
import { cn } from '@/utils';
import { APP_CONFIG } from '@/constants';

export function Header() {
  const navigate = useNavigate();
  const isDesktop = useIsDesktop();
  const itemCount = useCartStore((s) => s.getItemCount());
  const user = useAuthStore((s) => s.user);
  const locationArea = useAppStore((s) => s.locationArea);
  const locationZone = useAppStore((s) => s.locationZone);

  const handleLocationClick = () => {
    navigate(ROUTES.LOCATION_SELECTION);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Desktop Header */}
        {isDesktop ? (
          <div className="flex items-center h-20 gap-8">
            {/* Logo */}
            <Link to={ROUTES.HOME} className="flex items-center gap-2 shrink-0">
              <span className="text-2xl">🥕</span>
              <span className="text-xl font-bold text-primary">{APP_CONFIG.name}</span>
            </Link>

            {/* Location */}
            <button
              onClick={handleLocationClick}
              className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              <MapPin size={16} className="text-primary" />
              <span className="font-medium">{locationArea}, {locationZone}</span>
            </button>

            {/* Search */}
            <div className="flex-1 max-w-xl">
              <SearchBar
                onSearch={(query) => navigate(`${ROUTES.SEARCH}?q=${query}`)}
                placeholder="Search for products..."
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(ROUTES.CART)}
                className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <ShoppingCart size={22} className="text-text-primary" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>

              {user ? (
                <button
                  onClick={() => navigate(ROUTES.ACCOUNT)}
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary"
                >
                  {user.displayName.charAt(0)}
                </button>
              ) : (
                <Link
                  to={ROUTES.LOGIN}
                  className="px-5 py-2 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-colors"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        ) : (
          /* Mobile Header */
          <div className="flex flex-col py-4 gap-3.5">
            <div className="flex items-center justify-between">
              <Link to={ROUTES.HOME} className="flex items-center gap-1.5">
                <span className="text-xl">🥕</span>
                <span className="text-lg font-bold text-primary">{APP_CONFIG.name}</span>
              </Link>

              <button
                onClick={handleLocationClick}
                className="flex items-center gap-1 text-xs text-text-secondary cursor-pointer"
              >
                <MapPin size={14} className="text-primary" />
                <span className={cn('font-medium max-w-[120px] truncate')}>
                  {locationArea}, {locationZone}
                </span>
              </button>
            </div>

            <SearchBar
              onSearch={(query) => navigate(`${ROUTES.SEARCH}?q=${query}`)}
              placeholder="Search products..."
            />
          </div>
        )}
      </div>
    </header>
  );
}
