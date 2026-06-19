import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Heart, Share2, Star } from 'lucide-react';
import { useProductStore, useCartStore, useFavoriteStore, useAppStore } from '@/stores';
import { Button, QuantitySelector, PageSpinner } from '@/components/ui';
import { formatCurrency } from '@/utils';

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { selectedProduct, fetchProductById, clearSelectedProduct, isLoading } = useProductStore();
  const { isInCart, getItemQuantity, updateQuantity, addItem } = useCartStore();
  const { isFavorite, toggleFavorite } = useFavoriteStore();
  const addToast = useAppStore((s) => s.addToast);

  const [isDetailOpen, setIsDetailOpen] = useState(true);
  const [isNutritionOpen, setIsNutritionOpen] = useState(false);
  const [isReviewsOpen, setIsReviewsOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (id) {
      fetchProductById(id);
    }
    return () => {
      clearSelectedProduct();
    };
  }, [id, fetchProductById, clearSelectedProduct]);

  if (isLoading) {
    return <PageSpinner />;
  }

  if (!selectedProduct) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center">
        <h2 className="text-xl font-bold text-text-primary mb-2">Product Not Found</h2>
        <p className="text-sm text-text-secondary mb-6">
          The product you are looking for does not exist or has been removed.
        </p>
        <Button onClick={() => navigate(-1)}>Go Back</Button>
      </div>
    );
  }

  const inCart = isInCart(selectedProduct.id);
  const cartQty = getItemQuantity(selectedProduct.id);
  const isFav = isFavorite(selectedProduct.id);

  const handleAddToCart = () => {
    if (!selectedProduct.inStock) return;
    addItem(selectedProduct);
    addToast({ type: 'success', message: `${selectedProduct.name} added to cart` });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast({ type: 'success', message: 'Product link copied to clipboard!' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      {/* Mobile back header */}
      <div className="flex items-center justify-between mb-4 lg:hidden">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-text-primary hover:bg-gray-100 rounded-full"
          aria-label="Go back"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          <button onClick={handleShare} className="p-2 text-text-secondary hover:text-primary" aria-label="Share">
            <Share2 size={20} />
          </button>
          <button
            onClick={() => toggleFavorite(selectedProduct)}
            className="p-2 text-text-secondary hover:text-error"
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart size={20} className={isFav ? 'fill-error text-error' : ''} />
          </button>
        </div>
      </div>

      {/* Main split details grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left column: Image */}
        <div className="bg-background-secondary rounded-3xl p-8 flex items-center justify-center min-h-[300px] md:min-h-[400px] relative overflow-hidden">
          {!imgError && selectedProduct.image ? (
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-56 h-56 md:w-72 md:h-72 object-contain animate-scale-in"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="w-48 h-48 md:w-64 md:h-64 bg-white/40 rounded-full flex items-center justify-center text-8xl shadow-inner animate-scale-in">
              🛒
            </div>
          )}
          {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
            <span className="absolute top-4 left-4 bg-error text-white font-bold px-3 py-1 rounded-full text-sm">
              Sale
            </span>
          )}
        </div>

        {/* Right column: Info panels */}
        <div className="space-y-6">
          {/* Product titles */}
          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary">
                {selectedProduct.name}
              </h1>
              {/* Desktop actions */}
              <div className="hidden lg:flex gap-3">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-xl border hover:bg-gray-50 transition-colors text-text-secondary"
                  title="Share product"
                  aria-label="Share product"
                >
                  <Share2 size={20} />
                </button>
                <button
                  onClick={() => toggleFavorite(selectedProduct)}
                  className={`p-2.5 rounded-xl border hover:bg-gray-50 transition-colors ${
                    isFav ? 'text-error border-error/20 bg-error/5' : 'text-text-secondary'
                  }`}
                  title="Add to favorites"
                  aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart size={20} className={isFav ? 'fill-error' : ''} />
                </button>
              </div>
            </div>
            <p className="text-sm md:text-base font-medium text-text-secondary mt-1">
              {selectedProduct.quantity} {selectedProduct.unit}
            </p>
          </div>

          {/* Pricing & qty selector */}
          <div className="flex items-center justify-between py-4 border-t border-b">
            {inCart ? (
              <QuantitySelector
                quantity={cartQty}
                onIncrement={() => updateQuantity(selectedProduct.id, cartQty + 1)}
                onDecrement={() => updateQuantity(selectedProduct.id, cartQty - 1)}
              />
            ) : (
              <span className="text-sm text-text-secondary font-medium">
                Not in cart yet
              </span>
            )}

            <div className="text-right">
              <span className="text-2xl md:text-3xl font-black text-text-primary tabular-nums">
                {formatCurrency(selectedProduct.price)}
              </span>
              {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                <div className="text-sm text-text-tertiary line-through tabular-nums">
                  {formatCurrency(selectedProduct.originalPrice)}
                </div>
              )}
            </div>
          </div>

          {/* Collapsible details panels */}
          <div className="space-y-3">
            {/* Product Detail Accordion */}
            <div className="border rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setIsDetailOpen(!isDetailOpen)}
                className="w-full px-5 py-4 flex items-center justify-between font-bold text-text-primary hover:bg-gray-50 transition-colors"
                aria-expanded={isDetailOpen}
              >
                <span>Product Detail</span>
                <ChevronRight
                  size={18}
                  className={`transition-transform duration-200 ${isDetailOpen ? 'rotate-90' : ''}`}
                />
              </button>
              {isDetailOpen && (
                <div className="px-5 pb-4 text-sm text-text-secondary leading-relaxed border-t pt-3 animate-slide-up">
                  {selectedProduct.description}
                  {selectedProduct.details && (
                    <p className="mt-3 font-medium text-text-primary">{selectedProduct.details}</p>
                  )}
                </div>
              )}
            </div>

            {/* Nutrition Facts Accordion */}
            <div className="border rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setIsNutritionOpen(!isNutritionOpen)}
                className="w-full px-5 py-4 flex items-center justify-between font-bold text-text-primary hover:bg-gray-50 transition-colors"
                aria-expanded={isNutritionOpen}
              >
                <span>Nutrition Facts</span>
                <ChevronRight
                  size={18}
                  className={`transition-transform duration-200 ${isNutritionOpen ? 'rotate-90' : ''}`}
                />
              </button>
              {isNutritionOpen && (
                <div className="px-5 pb-4 border-t pt-3 animate-slide-up">
                  {selectedProduct.nutritionFacts && selectedProduct.nutritionFacts.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3">
                      {selectedProduct.nutritionFacts.map((fact) => (
                        <div
                          key={fact.label}
                          className="flex justify-between p-2.5 bg-background-secondary rounded-lg text-xs"
                        >
                          <span className="text-text-secondary font-medium">{fact.label}</span>
                          <span className="text-text-primary font-bold">{fact.value}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-text-secondary">
                      Nutritional information not specified for this item.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Reviews Accordion */}
            <div className="border rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setIsReviewsOpen(!isReviewsOpen)}
                className="w-full px-5 py-4 flex items-center justify-between font-bold text-text-primary hover:bg-gray-50 transition-colors"
                aria-expanded={isReviewsOpen}
              >
                <span className="flex items-center gap-1.5">
                  <span>Reviews</span>
                  <span className="flex items-center text-amber-500 gap-0.5 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-full">
                    <Star size={12} className="fill-amber-500" />
                    {selectedProduct.rating}
                  </span>
                </span>
                <ChevronRight
                  size={18}
                  className={`transition-transform duration-200 ${isReviewsOpen ? 'rotate-90' : ''}`}
                />
              </button>
              {isReviewsOpen && (
                <div className="px-5 pb-4 border-t pt-3 text-sm text-text-secondary animate-slide-up">
                  <p className="font-semibold text-text-primary mb-1">
                    Based on {selectedProduct.reviewCount} customer reviews
                  </p>
                  <p className="text-xs">
                    95% of buyers recommend this product. Satisfactory quality guarantees organic sourcing directly from local farms.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Add to Basket Action */}
          <div className="pt-4">
            <Button
              fullWidth
              size="lg"
              onClick={handleAddToCart}
              disabled={!selectedProduct.inStock}
              className="py-4 font-bold text-lg"
            >
              {selectedProduct.inStock
                ? inCart
                  ? `Add More — ${formatCurrency(selectedProduct.price)}`
                  : 'Add To Basket'
                : 'Out of Stock'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
