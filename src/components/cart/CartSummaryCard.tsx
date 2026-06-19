import { formatCurrency } from '@/utils';
import { useCartStore } from '@/stores';
import { Button } from '@/components/ui';
import { cn } from '@/utils';
import { APP_CONFIG } from '@/constants';

interface CartSummaryCardProps {
  onCheckout?: () => void;
  className?: string;
}

export function CartSummaryCard({ onCheckout, className }: CartSummaryCardProps) {
  // Derive summary from items and coupon directly to avoid infinite re-render loop.
  // getSummary() creates a new object each call, which Zustand's shallow comparison
  // treats as changed, causing an infinite re-render cycle when used in a selector.
  const items = useCartStore((s) => s.items);
  const appliedCoupon = useCartStore((s) => s.appliedCoupon);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const deliveryFee =
    subtotal >= APP_CONFIG.freeDeliveryThreshold ? 0 : APP_CONFIG.deliveryFee;
  const discount =
    appliedCoupon && appliedCoupon.discountPercent > 0
      ? (subtotal * appliedCoupon.discountPercent) / 100
      : 0;
  const total = Math.max(subtotal + deliveryFee - discount, 0);

  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-border/60 p-5',
        className
      )}
    >
      <h3 className="text-lg font-bold text-text-primary mb-4">Order Summary</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Subtotal</span>
          <span className="font-medium text-text-primary">
            {formatCurrency(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Delivery Fee</span>
          <span className="font-medium text-text-primary">
            {deliveryFee === 0 ? (
              <span className="text-success">Free</span>
            ) : (
              formatCurrency(deliveryFee)
            )}
          </span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Discount</span>
            <span className="font-medium text-success">
              -{formatCurrency(discount)}
            </span>
          </div>
        )}

        <div className="h-px bg-border my-2" />

        <div className="flex justify-between">
          <span className="text-base font-bold text-text-primary">Total</span>
          <span className="text-base font-bold text-text-primary">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      {subtotal > 0 && subtotal < APP_CONFIG.freeDeliveryThreshold && (
        <p className="text-xs text-text-secondary text-center mb-4">
          Add{' '}
          <span className="font-bold text-primary">
            {formatCurrency(APP_CONFIG.freeDeliveryThreshold - subtotal)}
          </span>{' '}
          more for free delivery!
        </p>
      )}

      {onCheckout && (
        <Button
          fullWidth
          size="lg"
          onClick={onCheckout}
          disabled={itemCount === 0}
        >
          Proceed to Checkout
        </Button>
      )}
    </div>
  );
}
