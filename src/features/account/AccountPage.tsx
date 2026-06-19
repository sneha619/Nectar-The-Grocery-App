import { useNavigate } from 'react-router-dom';
import { User, MapPin, Package, ChevronRight, LogOut, Heart, ShoppingCart } from 'lucide-react';
import { useAuthStore, useCartStore, useFavoriteStore } from '@/stores';
import { ROUTES } from '@/constants';
import { Button } from '@/components/ui';

export function AccountPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const itemCount = useCartStore((s) => s.getItemCount());
  const favCount = useFavoriteStore((s) => s.getFavoriteCount());

  const handleLogout = () => {
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  if (!user) return null;

  const menuItems = [
    {
      icon: <Package size={20} />,
      label: 'My Orders',
      subtitle: 'View your order history',
      onClick: () => navigate(ROUTES.ORDERS),
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: <Heart size={20} />,
      label: 'Favorites',
      subtitle: `${favCount} saved items`,
      onClick: () => navigate(ROUTES.FAVORITES),
      color: 'text-error',
      bgColor: 'bg-error/10',
    },
    {
      icon: <ShoppingCart size={20} />,
      label: 'Cart',
      subtitle: `${itemCount} items in cart`,
      onClick: () => navigate(ROUTES.CART),
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: <MapPin size={20} />,
      label: 'Delivery Addresses',
      subtitle: user.addresses.length > 0
        ? `${user.addresses.length} saved address${user.addresses.length > 1 ? 'es' : ''}`
        : 'No addresses saved',
      onClick: () => navigate(ROUTES.ADDRESSES),
      color: 'text-info',
      bgColor: 'bg-info/10',
    },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 lg:px-8 py-6">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-border/60 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            {user.avatar ? (
              <img
                src={user.avatar}
                alt={user.displayName}
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <User size={28} className="text-primary" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-text-primary truncate">
              {user.displayName}
            </h1>
            <p className="text-sm text-text-secondary truncate">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-white rounded-2xl border border-border/60 overflow-hidden mb-6">
        {menuItems.map((item, index) => (
          <button
            key={item.label}
            onClick={item.onClick}
            className={`w-full flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors text-left ${
              index < menuItems.length - 1 ? 'border-b border-border/40' : ''
            }`}
          >
            <div className={`w-10 h-10 rounded-xl ${item.bgColor} flex items-center justify-center ${item.color}`}>
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-text-primary">{item.label}</p>
              <p className="text-xs text-text-secondary">{item.subtitle}</p>
            </div>
            <ChevronRight size={18} className="text-text-tertiary shrink-0" />
          </button>
        ))}
      </div>

      {/* Logout */}
      <Button
        variant="outline"
        fullWidth
        size="lg"
        onClick={handleLogout}
        className="gap-2 border-error/30 text-error hover:bg-error/5"
      >
        <LogOut size={20} />
        Log Out
      </Button>
    </div>
  );
}
