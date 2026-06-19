import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, ShoppingCart, Heart, User } from 'lucide-react';
import { ROUTES } from '@/constants';
import { useCartStore, useFavoriteStore } from '@/stores';
import { cn } from '@/utils';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

export function MobileNav() {
  const location = useLocation();
  const itemCount = useCartStore((s) => s.getItemCount());
  const favCount = useFavoriteStore((s) => s.getFavoriteCount());

  const navItems: NavItem[] = [
    { path: ROUTES.HOME, label: 'Shop', icon: <Home size={22} /> },
    { path: ROUTES.SEARCH, label: 'Explore', icon: <Search size={22} /> },
    { path: ROUTES.CART, label: 'Cart', icon: <ShoppingCart size={22} />, badge: itemCount },
    { path: ROUTES.FAVORITES, label: 'Favorites', icon: <Heart size={22} />, badge: favCount },
    { path: ROUTES.ACCOUNT, label: 'Account', icon: <User size={22} /> },
  ];

  // Hide nav on auth pages
  const hiddenPaths: string[] = [ROUTES.LOGIN, ROUTES.REGISTER, ROUTES.ONBOARDING];
  if (hiddenPaths.includes(location.pathname)) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border/40 lg:hidden safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'relative flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg',
                'transition-colors duration-200',
                isActive
                  ? 'text-primary'
                  : 'text-text-tertiary hover:text-text-secondary'
              )
            }
          >
            <div className="relative">
              {item.icon}
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {item.badge > 9 ? '9+' : item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
