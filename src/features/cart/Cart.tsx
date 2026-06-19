import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { useCartStore, useAppStore } from '@/stores';
import { CartItemCard } from '@/components/cart/CartItemCard';
import { CartSummaryCard } from '@/components/cart/CartSummaryCard';
import { Button, EmptyState } from '@/components/ui';
import { ROUTES } from '@/constants';

export function Cart() {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const addToast = useAppStore((s) => s.addToast);

  const handleClearCart = () => {
    clearCart();
    addToast({ type: 'info', message: 'Cart has been cleared' });
  };

  const handleCheckout = () => {
    navigate(ROUTES.CHECKOUT);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <EmptyState
          icon={
            <div className="w-24 h-24 bg-primary/5 rounded-full flex items-center justify-center">
              <ShoppingCart size={48} className="text-primary/40" />
            </div>
          }
          title="Your Cart is Empty"
          description="Looks like you haven't added anything to your cart yet. Start shopping and add items to your basket."
          action={
            <Button onClick={() => navigate(ROUTES.SHOP)} size="lg">
              Start Shopping
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-text-primary">
            My Cart
          </h1>
          <p className="text-xs md:text-sm text-text-secondary mt-0.5">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your basket
          </p>
        </div>
        <button
          onClick={handleClearCart}
          className="flex items-center gap-1.5 text-sm font-semibold text-error hover:underline transition-colors"
          aria-label="Clear entire cart"
        >
          <Trash2 size={16} />
          <span className="hidden sm:inline">Clear All</span>
        </button>
      </div>

      {/* Cart Layout: items + summary side by side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-border/60 p-4 md:p-6">
            {items.map((item) => (
              <CartItemCard key={item.product.id} item={item} />
            ))}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-20">
            <CartSummaryCard onCheckout={handleCheckout} />

            {/* Continue Shopping link */}
            <div className="mt-4 text-center">
              <button
                onClick={() => navigate(ROUTES.SHOP)}
                className="text-sm font-semibold text-primary hover:underline transition-colors"
              >
                ← Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
