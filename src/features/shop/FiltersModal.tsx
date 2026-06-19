import { useProductStore } from '@/stores';
import { Button, Modal } from '@/components/ui';
import { ProductCategory } from '@/constants/enums';
import { titleCase } from '@/utils';

interface FiltersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: () => void;
}

export function FiltersModal({ isOpen, onClose, onApply }: FiltersModalProps) {
  const { filters, setFilters, resetFilters } = useProductStore();

  const handleCategorySelect = (cat: ProductCategory) => {
    if (filters.category === cat) {
      // Toggle off
      const { category: _, ...rest } = filters;
      setFilters(rest);
    } else {
      setFilters({ ...filters, category: cat });
    }
  };

  const handleSortSelect = (sort: 'price-asc' | 'price-desc' | 'rating' | 'name') => {
    if (filters.sortBy === sort) {
      const { sortBy: _, ...rest } = filters;
      setFilters(rest);
    } else {
      setFilters({ ...filters, sortBy: sort });
    }
  };

  const handleStockToggle = () => {
    setFilters({ ...filters, inStockOnly: !filters.inStockOnly });
  };

  const handleClearAll = () => {
    resetFilters();
  };

  const handleApply = () => {
    onApply();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Filters">
      <div className="space-y-6 animate-scale-in">
        {/* Sorting Selection */}
        <div className="space-y-2">
          <h4 className="text-base font-bold text-text-primary">Sort By</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'price-asc', label: 'Price: Low to High' },
              { id: 'price-desc', label: 'Price: High to Low' },
              { id: 'rating', label: 'Customer Rating' },
              { id: 'name', label: 'Alphabetical' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() =>
                  handleSortSelect(opt.id as 'price-asc' | 'price-desc' | 'rating' | 'name')
                }
                className={`px-3 py-2 text-xs font-semibold rounded-xl border text-center transition-all ${
                  filters.sortBy === opt.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border text-text-secondary hover:bg-gray-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Categories checklist */}
        <div className="space-y-2">
          <h4 className="text-base font-bold text-text-primary font-bold">Categories</h4>
          <div className="max-h-40 overflow-y-auto space-y-2 pr-1">
            {Object.values(ProductCategory).map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-3 px-3 py-2 bg-background-secondary rounded-xl cursor-pointer hover:bg-gray-200 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={filters.category === cat}
                  onChange={() => handleCategorySelect(cat)}
                  className="w-4 h-4 rounded text-primary focus:ring-primary border-border"
                />
                <span className="text-sm font-medium text-text-primary">
                  {titleCase(cat)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Availability Toggle */}
        <div className="flex items-center justify-between border-t border-b py-4">
          <div>
            <h4 className="text-sm font-bold text-text-primary">In Stock Only</h4>
            <p className="text-xs text-text-secondary">Hide currently unavailable items</p>
          </div>
          <button
            onClick={handleStockToggle}
            className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none ${
              filters.inStockOnly ? 'bg-primary' : 'bg-gray-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 transform ${
                filters.inStockOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button variant="outline" size="md" onClick={handleClearAll} className="flex-1">
            Clear All
          </Button>
          <Button variant="primary" size="md" onClick={handleApply} className="flex-[2]">
            Apply Filter
          </Button>
        </div>
      </div>
    </Modal>
  );
}
