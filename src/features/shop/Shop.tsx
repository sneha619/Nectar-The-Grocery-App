import { useEffect, useState } from 'react';
import { useProductStore } from '@/stores';
import { ProductGrid } from '@/components/product';
import { DesktopSidebar } from '@/components/layout';
import { SearchBar } from '@/components/ui';
import { SlidersHorizontal } from 'lucide-react';
import { FiltersModal } from './FiltersModal';

export function Shop() {
  const { products, fetchProducts, filters, setFilters, resetFilters } = useProductStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchProducts();
    return () => {
      resetFilters();
    };
  }, [fetchProducts, resetFilters]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const updatedFilters = { ...filters, search: query };
    setFilters(updatedFilters);
    fetchProducts(updatedFilters);
  };

  const handleApplyFilters = () => {
    fetchProducts({ ...filters, search: searchQuery });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <DesktopSidebar />

        {/* Main Catalog Area */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Header */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b pb-4">
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-text-primary">
                Shop Catalog
              </h1>
              <p className="text-xs md:text-sm text-text-secondary mt-0.5">
                Browse our selection of fresh groceries
              </p>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex-1 md:w-64">
                <SearchBar
                  value={searchQuery}
                  onSearch={handleSearch}
                  placeholder="Search products..."
                />
              </div>
              <button
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center gap-2 px-4 py-2 border rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors text-sm font-semibold text-text-primary shrink-0"
              >
                <SlidersHorizontal size={16} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Grid or Empty State */}
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="text-4xl mb-4">🛒</span>
              <h3 className="text-lg font-bold text-text-primary mb-1">
                No products found
              </h3>
              <p className="text-sm text-text-secondary max-w-xs">
                Try refining your filters or search terms.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  resetFilters();
                  fetchProducts();
                }}
                className="mt-4 text-sm font-bold text-primary hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>

      {/* Filters Modal */}
      <FiltersModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
      />
    </div>
  );
}
