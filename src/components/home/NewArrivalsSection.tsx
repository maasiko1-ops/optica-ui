import Link from 'next/link';
import { fetchProductsByBadgeServer } from '@/lib/serverCatalog';
import ProductCarousel from './ProductCarousel';

export default async function NewArrivalsSection() {
  const products = await fetchProductsByBadgeServer('new', 10).catch(() => []);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-800">Новинки</h2>
        <Link href="/catalog?sort=newest" className="text-sm text-[#1B6978] font-medium hover:underline">
          Смотреть все →
        </Link>
      </div>
      <ProductCarousel products={products} />
    </section>
  );
}
