import type { Product } from '@/types';
import { ProductCard } from './ProductCard';
import { cn } from '@/utils';

interface ProductGridProps {
  products: Product[];
  className?: string;
}

export function ProductGrid({ products, className }: ProductGridProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3',
        'md:grid-cols-3 md:gap-4',
        'lg:grid-cols-4 lg:gap-5',
        'xl:grid-cols-5',
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
