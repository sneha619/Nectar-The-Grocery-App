import { useState } from 'react';
import { Heart, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn, formatCurrency, calcDiscountPercent } from '@/utils';
import { buildRoute } from '@/constants';
import { useCartStore, useFavoriteStore, useAppStore } from '@/stores';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const navigate = useNavigate();
  const { addItem, incrementItem, decrementItem } = useCartStore();
  const cartQty = useCartStore((s) => s.getItemQuantity(product.id));
  const { isFavorite, toggleFavorite } = useFavoriteStore();
  const addToast = useAppStore((s) => s.addToast);

  const [imgError, setImgError] = useState(false);

  const isFav = isFavorite(product.id);
  const inCart = cartQty > 0;
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPct = hasDiscount
    ? calcDiscountPercent(product.originalPrice!, product.price)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product);
    addToast({ type: 'success', message: `${product.name} added to cart` });
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    incrementItem(product.id);
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    decrementItem(product.id);
  };

  const handleToggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <div
      onClick={() => navigate(buildRoute.productDetail(product.id))}
      className={cn(
        'group relative flex flex-col bg-white rounded-2xl border border-border/60',
        'p-3.5 cursor-pointer transition-all duration-300',
        'hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20',
        'hover:-translate-y-0.5',
        className
      )}
    >
      {/* Discount Badge */}
      {hasDiscount && (
        <span className="absolute top-2.5 left-2.5 bg-error text-white text-xs font-bold px-2 py-0.5 rounded-full z-10">
          -{discountPct}%
        </span>
      )}

      {/* Favorite Button */}
      <button
        onClick={handleToggleFav}
        className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full transition-all duration-200 hover:scale-110"
        aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart
          size={18}
          className={cn(
            'transition-colors duration-200',
            isFav ? 'fill-error text-error' : 'text-text-tertiary'
          )}
        />
      </button>

      {/* Product Image */}
      <div className="flex items-center justify-center h-28 mb-3">
        {!imgError && product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-24 h-24 object-contain rounded-xl transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
            🛒
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1">
        <h3 className="text-sm font-bold text-text-primary line-clamp-1 mb-0.5">
          {product.name}
        </h3>
        <p className="text-xs text-text-secondary mb-3">
          {product.quantity} {product.unit}
        </p>

        {/* Price & Cart Controls */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-base font-bold text-text-primary">
              {formatCurrency(product.price)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-text-tertiary line-through">
                {formatCurrency(product.originalPrice!)}
              </span>
            )}
          </div>

          {inCart ? (
            /* Inline mini quantity selector */
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleDecrement}
                className="w-8 h-8 rounded-lg border-2 border-border flex items-center justify-center text-text-secondary hover:border-primary hover:text-primary transition-all active:scale-90"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="text-sm font-bold text-text-primary min-w-[20px] text-center tabular-nums">
                {cartQty}
              </span>
              <button
                onClick={handleIncrement}
                className="w-8 h-8 rounded-lg bg-primary border-2 border-primary flex items-center justify-center text-white hover:bg-primary-dark transition-all active:scale-90"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          ) : (
            /* Add to cart button */
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={cn(
                'w-10 h-10 rounded-xl flex items-center justify-center',
                'transition-all duration-200',
                product.inStock
                  ? 'bg-primary text-white hover:bg-primary-dark active:scale-95'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              )}
              aria-label="Add to cart"
            >
              <Plus size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
