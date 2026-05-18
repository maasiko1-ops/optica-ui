import ProductCard from '@/components/home/ProductCard';
import type { ApiProduct } from '@/lib/catalogService';

export default function ProductGrid({ products }: { products: ApiProduct[] }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="text-6xl mb-4">👓</span>
        <p className="text-gray-500 text-lg font-medium">Товары не найдены</p>
        <p className="text-gray-400 text-sm mt-1">Попробуйте изменить параметры фильтрации</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
