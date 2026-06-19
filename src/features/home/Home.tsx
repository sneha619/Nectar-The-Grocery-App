import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProductStore } from '@/stores';
import { ProductCard } from '@/components/product';
import { DesktopSidebar } from '@/components/layout';
import { SearchBar } from '@/components/ui';
import { ChevronRight } from 'lucide-react';
import { buildRoute, ROUTES } from '@/constants';

export function Home() {
  const navigate = useNavigate();
  const {
    exclusiveOffers,
    bestSelling,
    categories,
    fetchExclusiveOffers,
    fetchBestSelling,
    fetchCategories,
  } = useProductStore();

  const [activeBannerIdx, setActiveBannerIdx] = useState(0);

  const banners = [
    {
      id: 'b1',
      title: 'Fresh Vegetables',
      subtitle: 'Get Up To 40% OFF',
      color: 'bg-emerald-50 border-emerald-100',
      textColor: 'text-emerald-800',
      btnColor: 'bg-emerald-600 hover:bg-emerald-700',
      emoji: '🥗',
      slug: 'fresh_vegetables',
    },
    {
      id: 'b2',
      title: 'Organic Fruits',
      subtitle: 'Special Summer Deals',
      color: 'bg-amber-50 border-amber-100',
      textColor: 'text-amber-800',
      btnColor: 'bg-amber-600 hover:bg-amber-700',
      emoji: '🍓',
      slug: 'fresh_fruits',
    },
  ];

  useEffect(() => {
    fetchExclusiveOffers();
    fetchBestSelling();
    fetchCategories();
  }, [fetchExclusiveOffers, fetchBestSelling, fetchCategories]);

  // Rotate banners
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBannerIdx((idx) => (idx + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <DesktopSidebar />

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 space-y-8">
          {/* Mobile Search Bar (hidden on desktop) */}
          <div className="block lg:hidden mb-4">
            <SearchBar
              onSearch={(q) => navigate(`${ROUTES.SEARCH}?q=${q}`)}
              placeholder="Search store..."
            />
          </div>

          {/* Promotional Banner Carousel */}
          <div className="relative overflow-hidden rounded-2xl border aspect-[21/9] md:aspect-[3/1] shadow-sm">
            {banners.map((banner, idx) => (
              <div
                key={banner.id}
                className={`absolute inset-0 p-6 md:p-8 flex items-center justify-between transition-all duration-500 ease-in-out ${
                  idx === activeBannerIdx ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
                } ${banner.color}`}
              >
                <div className="space-y-2 md:space-y-4 max-w-[60%]">
                  <span className="inline-block px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full text-xs font-bold text-primary">
                    Promo of the Week
                  </span>
                  <h2 className="text-xl md:text-3xl font-extrabold text-text-primary leading-tight">
                    {banner.title}
                  </h2>
                  <p className="text-sm md:text-base font-bold text-text-secondary">
                    {banner.subtitle}
                  </p>
                  <button
                    onClick={() => navigate(buildRoute.category(banner.slug))}
                    className={`px-4 py-2 text-white text-xs md:text-sm font-semibold rounded-xl transition-all ${banner.btnColor}`}
                  >
                    Shop Now
                  </button>
                </div>
                <div className="text-6xl md:text-8xl select-none pr-4">
                  {banner.emoji}
                </div>
              </div>
            ))}

            {/* Slider Dots */}
            <div className="absolute bottom-4 left-6 flex gap-2">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveBannerIdx(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    idx === activeBannerIdx ? 'bg-primary w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Category Scroller Section (Mobile only, sidebar does it on desktop) */}
          <div className="lg:hidden space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-text-primary">Categories</h3>
              <button
                onClick={() => navigate(ROUTES.SHOP)}
                className="text-sm font-semibold text-primary flex items-center gap-0.5"
              >
                See All <ChevronRight size={16} />
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto scroll-x-hidden pb-2 snap-x">
              {categories.slice(0, 6).map((category) => (
                <button
                  key={category.id}
                  onClick={() => navigate(buildRoute.category(category.slug))}
                  className="flex flex-col items-center gap-2 shrink-0 snap-start w-20"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl transition-transform active:scale-95 shadow-sm border"
                    style={{
                      backgroundColor: category.color,
                      borderColor: category.borderColor,
                    }}
                  >
                    {category.name.charAt(0)}
                  </div>
                  <span className="text-[11px] font-bold text-text-primary text-center truncate w-full">
                    {category.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Exclusive Offers Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-text-primary">Exclusive Offer</h3>
              <button
                onClick={() => navigate(ROUTES.SHOP)}
                className="text-sm font-semibold text-primary flex items-center gap-0.5"
              >
                See All <ChevronRight size={16} />
              </button>
            </div>
            {exclusiveOffers.length === 0 ? (
              <div className="h-40 bg-gray-50 rounded-2xl border animate-pulse" />
            ) : (
              <div className="flex gap-4 overflow-x-auto scroll-x-hidden pb-4 snap-x">
                {exclusiveOffers.map((product) => (
                  <div key={product.id} className="w-44 shrink-0 snap-start">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Best Selling Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-text-primary">Best Selling</h3>
              <button
                onClick={() => navigate(ROUTES.SHOP)}
                className="text-sm font-semibold text-primary flex items-center gap-0.5"
              >
                See All <ChevronRight size={16} />
              </button>
            </div>
            {bestSelling.length === 0 ? (
              <div className="h-40 bg-gray-50 rounded-2xl border animate-pulse" />
            ) : (
              <div className="flex gap-4 overflow-x-auto scroll-x-hidden pb-4 snap-x">
                {bestSelling.map((product) => (
                  <div key={product.id} className="w-44 shrink-0 snap-start">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
