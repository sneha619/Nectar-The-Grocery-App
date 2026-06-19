import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductStore } from '@/stores';
import { SearchBar } from '@/components/ui';
import { buildRoute, ROUTES } from '@/constants';
import { DesktopSidebar } from '@/components/layout';

export function Explore() {
  const navigate = useNavigate();
  const { categories, fetchCategories } = useProductStore();

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <DesktopSidebar />

        {/* Main Content */}
        <div className="flex-1 min-w-0 space-y-6">
          <div className="text-center lg:text-left">
            <h1 className="text-2xl font-bold text-text-primary mb-1">
              Find Products
            </h1>
            <p className="text-sm text-text-secondary">
              Browse groceries by category and brand
            </p>
          </div>

          {/* Search bar directing to search page */}
          <div className="max-w-md">
            <SearchBar
              onSearch={(q) => navigate(`${ROUTES.SEARCH}?q=${q}`)}
              placeholder="Search store..."
            />
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {categories.map((category) => (
              <div
                key={category.id}
                onClick={() => navigate(buildRoute.category(category.slug))}
                style={{
                  backgroundColor: category.color,
                  borderColor: category.borderColor,
                }}
                className="flex flex-col items-center justify-center p-5 rounded-2xl border-2 cursor-pointer hover:shadow-md transition-all duration-300 hover:-translate-y-1 group"
              >
                {/* Visual Category Emoji or Letter Icon */}
                <div className="w-16 h-16 bg-white/70 rounded-full flex items-center justify-center text-2xl mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  🍊
                </div>
                <h3 className="text-sm font-bold text-text-primary text-center leading-tight">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
