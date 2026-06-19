import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { cn, formatCurrency } from '@/utils';
import { QuantitySelector } from '@/components/ui';
import { useCartStore, useAppStore } from '@/stores';
import { buildRoute } from '@/constants';
import type { CartItem as CartItemType } from '@/types';

interface CartItemProps {
  item: CartItemType;
  className?: string;
}

export function CartItemCard({ item, className }: CartItemProps) {
  const navigate = useNavigate();
  const { incrementItem, decrementItem, removeItem } = useCartStore();
  const addToast = useAppStore((s) => s.addToast);
  const [imgError, setImgError] = useState(false);

  const handleRemove = () => {
    removeItem(item.product.id);
    addToast({ type: 'info', message: `${item.product.name} removed from cart` });
  };

  const handleProductClick = () => {
    navigate(buildRoute.productDetail(item.product.id));
  };

  return (
    <div
      className={cn(
        'flex items-center gap-4 py-4 border-b border-border/60 last:border-b-0',
        className
      )}
    >
      {/* Image */}
      <div
        onClick={handleProductClick}
        className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center shrink-0 overflow-hidden cursor-pointer hover:bg-gray-100 transition-colors"
      >
        {!imgError && item.product.image ? (
          <img
            src={item.product.image}
            alt={item.product.name}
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
        <div className="flex items-start justify-between mb-1">
          <div
            onClick={handleProductClick}
            className="min-w-0 cursor-pointer hover:text-primary transition-colors group"
          >
            <h4 className="text-sm font-bold text-text-primary group-hover:text-primary transition-colors truncate">
              {item.product.name}
            </h4>
            <p className="text-xs text-text-secondary">
              {item.product.quantity} {item.product.unit}
            </p>
          </div>
          <button
            onClick={handleRemove}
            className="p-1.5 text-text-tertiary hover:text-error transition-colors shrink-0 cursor-pointer"
            aria-label={`Remove ${item.product.name}`}
          >
            <Trash2 size={16} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-2">
          <QuantitySelector
            quantity={item.quantity}
            onIncrement={() => incrementItem(item.product.id)}
            onDecrement={() => decrementItem(item.product.id)}
            size="sm"
          />
          <span className="text-base font-bold text-text-primary">
            {formatCurrency(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
