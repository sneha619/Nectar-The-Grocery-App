import { NavLink } from 'react-router-dom';
import { ROUTES, buildRoute } from '@/constants';
import { useProductStore } from '@/stores';
import { cn } from '@/utils';
import { useEffect } from 'react';

export function DesktopSidebar() {
  const { categories, fetchCategories } = useProductStore();

  useEffect(() => {
    if (categories.length === 0) {
      fetchCategories();
    }
  }, [categories.length, fetchCategories]);

  return (
    <aside className="hidden lg:block w-60 shrink-0">
      <div className="sticky top-20 space-y-1">
        <h3 className="text-xs font-semibold text-text-tertiary uppercase tracking-wider px-3 mb-3">
          Categories
        </h3>

        <NavLink
          to={ROUTES.SHOP}
          end
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/10 text-primary'
                : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
            )
          }
        >
          <span className="text-base">🏪</span>
          All Products
        </NavLink>

        {categories.map((category) => (
          <NavLink
            key={category.id}
            to={buildRoute.category(category.slug)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
              )
            }
          >
            <span
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs"
              style={{ backgroundColor: category.color }}
            >
              {category.name.charAt(0)}
            </span>
            <span className="truncate">{category.name}</span>
            <span className="ml-auto text-xs text-text-tertiary">
              {category.itemCount}
            </span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
