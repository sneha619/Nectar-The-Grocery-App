import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProductStore, useAppStore } from '@/stores';
import { useDebounce } from '@/hooks';
import { ProductGrid } from '@/components/product';
import { SearchBar, Spinner } from '@/components/ui';
import { SlidersHorizontal } from 'lucide-react';
import { FiltersModal } from './FiltersModal';
import { DesktopSidebar } from '@/components/layout';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') ?? '';

  const { products, fetchProducts, filters, setFilters, resetFilters } = useProductStore();
  const addToast = useAppStore((s) => s.addToast);

  const [searchVal, setSearchVal] = useState(queryParam);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const debouncedSearchVal = useDebounce(searchVal, 400);

  // Sync state with URL params
  useEffect(() => {
    setSearchVal(queryParam);
  }, [queryParam]);

  // Handle debounced query changes
  useEffect(() => {
    const performSearch = async () => {
      setIsSearching(true);
      const updatedFilters = { ...filters, search: debouncedSearchVal };
      setFilters(updatedFilters);
      
      // Update URL search query
      if (debouncedSearchVal) {
        setSearchParams({ q: debouncedSearchVal });
      } else {
        setSearchParams({});
      }

      await fetchProducts(updatedFilters);
      setIsSearching(false);
    };

    performSearch();
  }, [debouncedSearchVal, setSearchParams, setFilters, fetchProducts]);

  const handleApplyFilters = () => {
    fetchProducts({ ...filters, search: debouncedSearchVal });
    addToast({ type: 'success', message: 'Filters applied' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <DesktopSidebar />

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 space-y-6">
          {/* Header & Controls */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b pb-4">
            <div className="flex-1 max-w-md">
              <SearchBar
                value={searchVal}
                onSearch={setSearchVal}
                placeholder="Search for fresh items..."
                autoFocus
              />
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4">
              <span className="text-sm text-text-secondary">
                {products.length} products found
              </span>
              <button
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center gap-2 px-4 py-2 border rounded-xl hover:bg-gray-50 transition-colors text-sm font-semibold text-text-primary"
              >
                <SlidersHorizontal size={16} />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Search Results */}
          {isSearching ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Spinner size="lg" />
              <p className="text-sm text-text-secondary mt-3">Searching the store...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
              <span className="text-5xl mb-4">🔍</span>
              <h3 className="text-lg font-bold text-text-primary mb-1">
                No Results Found
              </h3>
              <p className="text-sm text-text-secondary max-w-xs leading-relaxed">
                We couldn't find any items matching "{debouncedSearchVal}". Check spelling or try other filters.
              </p>
              <button
                onClick={() => {
                  setSearchVal('');
                  resetFilters();
                }}
                className="mt-4 text-sm font-bold text-primary hover:underline"
              >
                Clear Search & Filters
              </button>
            </div>
          ) : (
            <div className="animate-fade-in">
              <ProductGrid products={products} />
            </div>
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
