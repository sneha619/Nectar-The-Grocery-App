import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar, Clock, MapPin } from 'lucide-react';
import { useOrderStore } from '@/stores';
import { ROUTES } from '@/constants';
import { Button } from '@/components/ui';
import { formatCurrency } from '@/utils';

export function OrderHistoryPage() {
  const navigate = useNavigate();
  const orders = useOrderStore((s) => s.orders);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success border-success/20';
      case 'processing':
        return 'bg-info/10 text-info border-info/20';
      case 'out_for_delivery':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'delivered':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'cancelled':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const formatStatus = (status: string) => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => navigate(ROUTES.ACCOUNT)}
          className="p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors"
          aria-label="Back to Account"
        >
          <ChevronLeft size={24} className="text-text-primary" />
        </button>
        <h1 className="text-xl font-bold text-text-primary">Order History</h1>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-border/60 p-8">
          <span className="text-5xl mb-4">📦</span>
          <h2 className="text-lg font-bold text-text-primary mb-2">No orders placed yet</h2>
          <p className="text-sm text-text-secondary max-w-xs mb-6">
            Explore our fresh collection of groceries and place your first order!
          </p>
          <Button onClick={() => navigate(ROUTES.HOME)}>Start Shopping</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
            const dateStr = new Date(order.createdAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-border/60 p-5 hover:border-primary/40 transition-all shadow-sm hover:shadow-md"
              >
                {/* Top header row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 mb-4">
                  <div>
                    <span className="text-xs text-text-secondary">Order Number</span>
                    <h3 className="text-sm font-bold text-text-primary">#{order.id}</h3>
                  </div>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {formatStatus(order.status)}
                  </span>
                </div>

                {/* Date, Delivery, Payment row */}
                <div className="grid grid-cols-2 gap-4 text-xs text-text-secondary mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-text-tertiary" />
                    <span>Ordered: {dateStr}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-text-tertiary" />
                    <span>ETA: {order.estimatedDelivery || '30-45 mins'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 col-span-2">
                    <MapPin size={14} className="text-text-tertiary shrink-0" />
                    <span className="truncate">
                      To: {order.address.street}, {order.address.city}
                    </span>
                  </div>
                </div>

                {/* Items thumbnails and list */}
                <div className="bg-background-secondary rounded-xl p-3 flex items-center justify-between gap-4 mb-4">
                  {/* Thumbnails */}
                  <div className="flex items-center -space-x-2 overflow-hidden">
                    {order.items.slice(0, 4).map((item) => (
                      <div
                        key={item.product.id}
                        className="w-10 h-10 rounded-lg border-2 border-white bg-white overflow-hidden shrink-0 shadow-sm"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                    {order.items.length > 4 && (
                      <div className="w-10 h-10 rounded-lg border-2 border-white bg-gray-200 text-[10px] font-bold flex items-center justify-center text-text-secondary shrink-0 shadow-sm">
                        +{order.items.length - 4}
                      </div>
                    )}
                  </div>

                  {/* Summary info */}
                  <div className="text-right shrink-0">
                    <span className="text-xs text-text-secondary block">
                      {itemCount} item{itemCount !== 1 ? 's' : ''}
                    </span>
                    <span className="text-sm font-extrabold text-text-primary">
                      {formatCurrency(order.total)}
                    </span>
                  </div>
                </div>

                {/* Detail list of items (collapsible or just showing text) */}
                <p className="text-[11px] text-text-secondary truncate">
                  <span className="font-semibold text-text-primary">Items: </span>
                  {order.items
                    .map((item) => `${item.product.name} (x${item.quantity})`)
                    .join(', ')}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
