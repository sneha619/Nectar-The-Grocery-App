import type { ProductCategory, ProductUnit } from '@/constants/enums';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  unit: ProductUnit;
  quantity: number;
  image: string;
  category: ProductCategory;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  nutritionFacts?: NutritionFact[];
  details?: string;
  tags?: string[];
}

export interface NutritionFact {
  label: string;
  value: string;
}

export interface Category {
  id: string;
  name: string;
  slug: ProductCategory;
  image: string;
  color: string;
  borderColor: string;
  itemCount: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  backgroundColor: string;
  ctaText: string;
  link: string;
}

export interface ProductFilters {
  category?: ProductCategory;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'price-asc' | 'price-desc' | 'rating' | 'name';
  inStockOnly?: boolean;
}
