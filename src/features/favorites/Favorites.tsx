import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ChevronRight, ShoppingCart } from 'lucide-react';
import { useFavoriteStore, useCartStore, useAppStore } from '@/stores';
import { Button, EmptyState } from '@/components/ui';
import { formatCurrency } from '@/utils';
import { DesktopSidebar } from '@/components/layout';
import { ROUTES, buildRoute } from '@/constants';

export function Favorites() {
  const navigate = useNavigate();
  const { favorites, removeFavorite, clearFavorites } = useFavoriteStore();
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useAppStore((s) => s.addToast);

  const handleAddAllToCart = () => {
    if (favorites.length === 0) return;

    let count = 0;
    favorites.forEach((prod) => {
      if (prod.inStock) {
        addItem(prod);
        count++;
      }
    });

    if (count > 0) {
      addToast({
        type: 'success',
        message: `Added ${count} items to your basket!`,
      });
      navigate(ROUTES.CART);
    } else {
      addToast({
        type: 'warning',
        message: 'No in-stock items available to add.',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex gap-8">
        <DesktopSidebar />

        <div className="flex-1 min-w-0 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-text-primary">
                Favorites
              </h1>
              <p className="text-xs md:text-sm text-text-secondary mt-0.5">
                Your personal wishlist ({favorites.length} items)
              </p>
            </div>
            {favorites.length > 0 && (
              <button
                onClick={clearFavorites}
                className="text-sm font-semibold text-error hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Content */}
          {favorites.length === 0 ? (
            <EmptyState
              icon={<span className="text-5xl">❤️</span>}
              title="No Favorites Yet"
              description="Tap the heart icon on any product to save it here for quick access later."
              action={
                <Button onClick={() => navigate(ROUTES.SHOP)}>
                  Explore Products
                </Button>
              }
            />
          ) : (
            <div className="space-y-4">
              <div className="border rounded-2xl overflow-hidden divide-y divide-border/60 bg-white">
                {favorites.map((product) => (
                  <FavoriteRow
                    key={product.id}
                    product={product}
                    onNavigate={() => navigate(buildRoute.productDetail(product.id))}
                    onRemove={() => {
                      removeFavorite(product.id);
                      addToast({
                        type: 'info',
                        message: `${product.name} removed from favorites`,
                      });
                    }}
                  />
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-4 max-w-md mx-auto">
                <Button
                  fullWidth
                  size="lg"
                  onClick={handleAddAllToCart}
                  className="py-4 font-bold text-lg flex items-center justify-center gap-2"
                >
                  <ShoppingCart size={20} />
                  <span>Add All To Basket</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ──────────────── FavoriteRow ──────────────── */
interface FavoriteRowProps {
  product: { id: string; name: string; price: number; quantity: number; unit: string; image: string };
  onNavigate: () => void;
  onRemove: () => void;
}

function FavoriteRow({ product, onNavigate, onRemove }: FavoriteRowProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={onNavigate}
      className="flex items-center gap-4 p-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer"
    >
      {/* Image */}
      <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
        {!imgError && product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-14 h-14 object-contain"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="text-xl">🛒</span>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <h4 className="text-sm font-bold text-text-primary truncate">
            {product.name}
          </h4>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="p-1.5 text-text-tertiary hover:text-error transition-colors"
            aria-label={`Remove ${product.name}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
        <p className="text-xs text-text-secondary mt-0.5">
          {product.quantity} {product.unit}
        </p>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-sm md:text-base font-bold text-text-primary">
          {formatCurrency(product.price)}
        </span>
        <ChevronRight size={18} className="text-text-tertiary" />
      </div>
    </div>
  );
}
