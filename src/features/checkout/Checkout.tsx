import { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  CreditCard,
  Tag,
  Check,
  Truck,
} from 'lucide-react';
import { useCartStore, useAuthStore, useAppStore, useOrderStore } from '@/stores';
import { Button } from '@/components/ui';
import { formatCurrency, cn } from '@/utils';
import { ROUTES } from '@/constants';
import type { PaymentMethod } from '@/types';

const PAYMENT_OPTIONS: { method: PaymentMethod; label: string; icon: string }[] = [
  { method: 'credit_card', label: 'Credit Card', icon: '💳' },
  { method: 'debit_card', label: 'Debit Card', icon: '🏧' },
  { method: 'upi', label: 'UPI', icon: '📱' },
  { method: 'cod', label: 'Cash on Delivery', icon: '💵' },
];

const DELIVERY_OPTIONS = [
  { id: 'standard', label: 'Standard Delivery', eta: '30–45 mins', fee: 0 },
  { id: 'express', label: 'Express Delivery', eta: '15–20 mins', fee: 2.99 },
];

export function Checkout() {
  const navigate = useNavigate();
  const { items, getSummary, clearCart } = useCartStore();
  const { user, selectedAddressId, setSelectedAddressId } = useAuthStore();
  const addToast = useAppStore((s) => s.addToast);
  const addOrder = useOrderStore((s) => s.addOrder);

  const summary = getSummary();
  const selectedAddress = user?.addresses.find((a) => a.id === selectedAddressId) ?? user?.addresses[0];

  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('credit_card');
  const [selectedDelivery, setSelectedDelivery] = useState('standard');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [isPlacing, setIsPlacing] = useState(false);

  // Track whether we are in the process of completing an order.
  // This prevents the empty-cart guard from firing after clearCart()
  // but before navigation completes.
  const isOrderCompleting = useRef(false);

  // Accordion state
  const [openSection, setOpenSection] = useState<'address' | 'payment' | 'promo' | 'delivery' | null>('delivery');

  const toggleSection = (section: typeof openSection) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const selectedDeliveryOption = useMemo(
    () => DELIVERY_OPTIONS.find((d) => d.id === selectedDelivery) ?? DELIVERY_OPTIONS[0],
    [selectedDelivery]
  );

  const handleApplyPromo = () => {
    if (!promoCode.trim()) return;
    setPromoApplied(true);
    addToast({ type: 'success', message: 'Promo code applied!' });
  };

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;

    setIsPlacing(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1800));

    // Simulate success (90%) or failure (10%)
    const isSuccess = Math.random() > 0.1;

    // Mark order as completing so the empty-cart guard doesn't redirect
    isOrderCompleting.current = true;

    if (isSuccess) {
      const orderId = `FK-${Math.floor(100000 + Math.random() * 900000)}`;
      const newOrder = {
        id: orderId,
        items: [...items],
        subtotal: summary.subtotal,
        deliveryFee: summary.deliveryFee,
        discount: summary.discount,
        total: summary.total,
        status: 'confirmed' as const,
        address: selectedAddress ?? {
          id: 'temp',
          label: 'Default Address',
          street: '123 Maple Street',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94105',
          isDefault: true
        },
        paymentMethod: selectedPayment,
        createdAt: new Date().toISOString(),
        estimatedDelivery: selectedDeliveryOption.eta,
      };

      addOrder(newOrder);

      // Navigate FIRST, then clear cart to avoid the empty-cart redirect race
      navigate(ROUTES.ORDER_SUCCESS, { state: { orderId }, replace: true });
      // Clear cart after a microtask to let navigation commit
      queueMicrotask(() => clearCart());
    } else {
      setIsPlacing(false);
      navigate(ROUTES.ORDER_FAILURE, { replace: true });
    }
  };

  // Guard: redirect to cart if empty (but not during order completion)
  const shouldRedirect = items.length === 0 && !isOrderCompleting.current;

  useEffect(() => {
    if (shouldRedirect) {
      navigate(ROUTES.CART, { replace: true });
    }
  }, [shouldRedirect, navigate]);

  if (shouldRedirect) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      {/* Mobile Back Header */}
      <div className="flex items-center gap-3 mb-6 lg:hidden">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-text-primary hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Go back"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-text-primary">Checkout</h1>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:block mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Checkout</h1>
        <p className="text-sm text-text-secondary mt-1">
          Review your order and complete the purchase
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Checkout Sections */}
        <div className="lg:col-span-2 space-y-4">
          {/* ─── Delivery Method ─── */}
          <div className="bg-white rounded-2xl border border-border/60 overflow-hidden">
            <button
              onClick={() => toggleSection('delivery')}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
              aria-expanded={openSection === 'delivery'}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                  <Truck size={20} className="text-success" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-text-primary">Delivery</h3>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {selectedDeliveryOption.label} — {selectedDeliveryOption.eta}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-primary hidden sm:inline">
                  Select Method
                </span>
                <ChevronRight
                  size={18}
                  className={cn(
                    'text-text-tertiary transition-transform duration-200',
                    openSection === 'delivery' && 'rotate-90'
                  )}
                />
              </div>
            </button>

            {openSection === 'delivery' && (
              <div className="px-5 pb-5 border-t pt-4 animate-slide-up">
                <div className="space-y-2.5">
                  {DELIVERY_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setSelectedDelivery(option.id)}
                      className={cn(
                        'w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left',
                        selectedDelivery === option.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border/60 hover:border-primary/30'
                      )}
                    >
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-text-primary">{option.label}</p>
                        <p className="text-xs text-text-secondary">{option.eta}</p>
                      </div>
                      <span className="text-sm font-bold text-text-primary">
                        {option.fee === 0 ? (
                          <span className="text-success">Free</span>
                        ) : (
                          formatCurrency(option.fee)
                        )}
                      </span>
                      {selectedDelivery === option.id && (
                        <Check size={18} className="text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ─── Delivery Address ─── */}
          <div className="bg-white rounded-2xl border border-border/60 overflow-hidden">
            <button
              onClick={() => toggleSection('address')}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
              aria-expanded={openSection === 'address'}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-text-primary">Delivery Address</h3>
                  {selectedAddress && (
                    <p className="text-xs text-text-secondary mt-0.5">
                      {selectedAddress.label} — {selectedAddress.street}
                    </p>
                  )}
                </div>
              </div>
              <ChevronRight
                size={18}
                className={cn(
                  'text-text-tertiary transition-transform duration-200',
                  openSection === 'address' && 'rotate-90'
                )}
              />
            </button>

            {openSection === 'address' && (
              <div className="px-5 pb-5 border-t pt-4 animate-slide-up">
                {selectedAddress ? (
                  <div className="space-y-3">
                    {user?.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={cn(
                          'p-4 rounded-xl border-2 transition-all cursor-pointer',
                          addr.id === selectedAddressId
                            ? 'border-primary bg-primary/5'
                            : 'border-border/60 hover:border-primary/30'
                        )}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-bold text-text-primary">
                                {addr.label}
                              </span>
                              {addr.isDefault && (
                                <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-text-secondary leading-relaxed">
                              {addr.street}, {addr.city}, {addr.state} {addr.zipCode}
                            </p>
                          </div>
                          {addr.id === selectedAddressId && (
                            <Check size={20} className="text-primary shrink-0 mt-0.5" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary">
                    No delivery address found. Please add one in your account settings.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* ─── Payment Method ─── */}
          <div className="bg-white rounded-2xl border border-border/60 overflow-hidden">
            <button
              onClick={() => toggleSection('payment')}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
              aria-expanded={openSection === 'payment'}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <CreditCard size={20} className="text-secondary" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-text-primary">Payment</h3>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {PAYMENT_OPTIONS.find((p) => p.method === selectedPayment)?.icon}{' '}
                    {PAYMENT_OPTIONS.find((p) => p.method === selectedPayment)?.label}
                  </p>
                </div>
              </div>
              <ChevronRight
                size={18}
                className={cn(
                  'text-text-tertiary transition-transform duration-200',
                  openSection === 'payment' && 'rotate-90'
                )}
              />
            </button>

            {openSection === 'payment' && (
              <div className="px-5 pb-5 border-t pt-4 animate-slide-up">
                <div className="space-y-2.5">
                  {PAYMENT_OPTIONS.map((option) => (
                    <button
                      key={option.method}
                      onClick={() => setSelectedPayment(option.method)}
                      className={cn(
                        'w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left',
                        selectedPayment === option.method
                          ? 'border-primary bg-primary/5'
                          : 'border-border/60 hover:border-primary/30'
                      )}
                    >
                      <span className="text-xl">{option.icon}</span>
                      <span className="text-sm font-semibold text-text-primary flex-1">
                        {option.label}
                      </span>
                      {selectedPayment === option.method && (
                        <Check size={18} className="text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ─── Promo Code ─── */}
          <div className="bg-white rounded-2xl border border-border/60 overflow-hidden">
            <button
              onClick={() => toggleSection('promo')}
              className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
              aria-expanded={openSection === 'promo'}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-info/10 flex items-center justify-center">
                  <Tag size={20} className="text-info" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-bold text-text-primary">Promo Code</h3>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {promoApplied ? `"${promoCode}" applied` : 'Pick discount'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!promoApplied && (
                  <span className="text-xs font-semibold text-primary hidden sm:inline">
                    Pick discount
                  </span>
                )}
                <ChevronRight
                  size={18}
                  className={cn(
                    'text-text-tertiary transition-transform duration-200',
                    openSection === 'promo' && 'rotate-90'
                  )}
                />
              </div>
            </button>

            {openSection === 'promo' && (
              <div className="px-5 pb-5 border-t pt-4 animate-slide-up">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => {
                      setPromoCode(e.target.value.toUpperCase());
                      setPromoApplied(false);
                    }}
                    placeholder="Enter promo code"
                    className="flex-1 px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                    disabled={promoApplied}
                  />
                  <Button
                    size="md"
                    variant={promoApplied ? 'secondary' : 'primary'}
                    onClick={handleApplyPromo}
                    disabled={!promoCode.trim() || promoApplied}
                  >
                    {promoApplied ? 'Applied ✓' : 'Apply'}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* ─── Order Items Summary (mobile visible, desktop collapsed) ─── */}
          <div className="bg-white rounded-2xl border border-border/60 p-5 lg:hidden">
            <h3 className="text-sm font-bold text-text-primary mb-3">
              Order Items ({items.length})
            </h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-text-primary truncate">
                      {item.product.name}
                    </p>
                    <p className="text-[10px] text-text-secondary">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-text-primary tabular-nums">
                    {formatCurrency(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-1">
          <div className="lg:sticky lg:top-20 space-y-4">
            {/* Desktop: Show items */}
            <div className="hidden lg:block bg-white rounded-2xl border border-border/60 p-5">
              <h3 className="text-sm font-bold text-text-primary mb-3">
                Order Items ({items.length})
              </h3>
              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-text-primary truncate">
                        {item.product.name}
                      </p>
                      <p className="text-[10px] text-text-secondary">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-text-primary tabular-nums">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary Totals */}
            <div className="bg-white rounded-2xl border border-border/60 p-5">
              <h3 className="text-lg font-bold text-text-primary mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Subtotal</span>
                  <span className="font-medium text-text-primary">
                    {formatCurrency(summary.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Delivery Fee</span>
                  <span className="font-medium text-text-primary">
                    {summary.deliveryFee === 0 ? (
                      <span className="text-success">Free</span>
                    ) : (
                      formatCurrency(summary.deliveryFee)
                    )}
                  </span>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-text-secondary">Discount</span>
                    <span className="font-medium text-success">
                      -{formatCurrency(summary.discount)}
                    </span>
                  </div>
                )}
                <div className="h-px bg-border my-2" />
                <div className="flex justify-between">
                  <span className="text-base font-bold text-text-primary">Total</span>
                  <span className="text-base font-bold text-text-primary">
                    {formatCurrency(summary.total)}
                  </span>
                </div>
              </div>

              {/* Terms notice */}
              <p className="text-[10px] text-text-tertiary text-center mb-4 leading-relaxed">
                By placing an order you agree to our{' '}
                <span className="font-bold text-text-primary underline cursor-pointer">
                  Terms
                </span>{' '}
                And{' '}
                <span className="font-bold text-text-primary underline cursor-pointer">
                  Conditions
                </span>
              </p>

              <Button
                fullWidth
                size="lg"
                onClick={handlePlaceOrder}
                isLoading={isPlacing}
                className="py-4 font-bold text-lg"
              >
                Place Order — {formatCurrency(summary.total)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
