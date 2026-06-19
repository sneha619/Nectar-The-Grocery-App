import { apiGet } from './api';
import { mockProducts, mockCategories } from '@/data';
import type { Product, Category, ProductFilters } from '@/types';

export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  const response = await apiGet<Product[]>('/products', mockProducts);
  let products = response.data;

  if (filters) {
    if (filters.category) {
      products = products.filter((p) => p.category === filters.category);
    }
    if (filters.search) {
      const query = filters.search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }
    if (filters.minPrice !== undefined) {
      products = products.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== undefined) {
      products = products.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters.inStockOnly) {
      products = products.filter((p) => p.inStock);
    }
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          products.sort((a, b) => b.rating - a.rating);
          break;
        case 'name':
          products.sort((a, b) => a.name.localeCompare(b.name));
          break;
      }
    }
  }

  return products;
}

export async function getProductById(id: string): Promise<Product | null> {
  const response = await apiGet<Product[]>('/products', mockProducts);
  return response.data.find((p) => p.id === id) ?? null;
}

export async function getCategories(): Promise<Category[]> {
  const response = await apiGet<Category[]>('/categories', mockCategories);
  return response.data;
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const response = await apiGet<Product[]>('/products', mockProducts);
  return response.data.filter((p) => p.category === categorySlug);
}

export async function searchProducts(query: string): Promise<Product[]> {
  return getProducts({ search: query });
}

export async function getExclusiveOffers(): Promise<Product[]> {
  const response = await apiGet<Product[]>('/products', mockProducts);
  return response.data.filter((p) => p.originalPrice && p.originalPrice > p.price);
}

export async function getBestSelling(): Promise<Product[]> {
  const response = await apiGet<Product[]>('/products', mockProducts);
  return response.data
    .filter((p) => p.inStock)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 8);
}
