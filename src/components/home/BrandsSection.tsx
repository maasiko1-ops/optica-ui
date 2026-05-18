import Link from 'next/link';
import { fetchBrandsServer } from '@/lib/serverCatalog';

export default async function BrandsSection() {
  const brands = await fetchBrandsServer().catch(() => []);

  if (brands.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Топ бренды</h2>
      <div className="flex flex-wrap gap-3">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/catalog?brand=${brand.slug}`}
            className="px-5 py-3 rounded-xl border border-gray-200 bg-white hover:border-[#1B6978] hover:shadow-sm transition-all font-semibold text-sm text-gray-700 hover:text-[#1B6978]"
          >
            {brand.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
