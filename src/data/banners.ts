import type { Banner } from '@/types';

export const mockBanners: Banner[] = [
  {
    id: 'banner01',
    title: 'Fresh Vegetables',
    subtitle: 'Get Up To 40% OFF',
    image: '/images/banners/vegetables-banner.png',
    backgroundColor: '#E8F5E3',
    ctaText: 'Shop Now',
    link: '/category/fresh_vegetables',
  },
  {
    id: 'banner02',
    title: 'Summer Fruits',
    subtitle: 'Seasonal Specials — 30% OFF',
    image: '/images/banners/fruits-banner.png',
    backgroundColor: '#FFF6E3',
    ctaText: 'Explore',
    link: '/category/fresh_fruits',
  },
  {
    id: 'banner03',
    title: 'Dairy Essentials',
    subtitle: 'Farm Fresh Daily',
    image: '/images/banners/dairy-banner.png',
    backgroundColor: '#FDE8E4',
    ctaText: 'Shop Now',
    link: '/category/dairy',
  },
];
