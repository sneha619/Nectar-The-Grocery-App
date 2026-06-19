import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, SlidersHorizontal } from 'lucide-react';
import { useProductStore } from '@/stores';
import { ProductGrid } from '@/components/product';
import { DesktopSidebar } from '@/components/layout';
import { FiltersModal } from './FiltersModal';
import { titleCase } from '@/utils';
import type { ProductCategory } from '@/constants/enums';

export function CategoryProducts() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, fetchProducts, filters, setFilters, resetFilters } = useProductStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (slug) {
      // Set the category filter and fetch
      setFilters({ ...filters, category: slug as ProductCategory });
      fetchProducts({ ...filters, category: slug as ProductCategory });
    }
    return () => {
      resetFilters();
    };
  }, [slug, fetchProducts, setFilters, resetFilters]);

  const handleApplyFilters = () => {
    fetchProducts({ ...filters, category: slug as ProductCategory });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <DesktopSidebar />

        {/* Main Content */}
        <div className="flex-1 min-w-0 space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="p-2 -ml-2 text-text-primary hover:bg-gray-100 rounded-full transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-text-primary">
                  {slug ? titleCase(slug) : 'Category'}
                </h1>
                <p className="text-xs md:text-sm text-text-secondary mt-0.5">
                  {products.length} items found
                </p>
              </div>
            </div>

            {/* Filter Toggle Button */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors text-sm font-semibold text-text-primary"
            >
              <SlidersHorizontal size={16} />
              <span>Filters</span>
            </button>
          </div>

          {/* Product Grid */}
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="text-4xl mb-4">🛒</span>
              <h3 className="text-lg font-bold text-text-primary mb-1">
                No products found
              </h3>
              <p className="text-sm text-text-secondary max-w-xs">
                We couldn't find any products in this category matching your active filters.
              </p>
              <button
                onClick={() => {
                  resetFilters();
                  fetchProducts({ category: slug as ProductCategory });
                }}
                className="mt-4 text-sm font-bold text-primary hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>

      {/* Filters Overlay/Modal */}
      <FiltersModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
      />
    </div>
  );
}
