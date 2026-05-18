import Link from 'next/link';
import { fetchProductsServer, fetchBrandsServer, fetchCategoriesServer } from '@/lib/serverCatalog';
import FilterSidebar from '@/components/catalog/FilterSidebar';
import SortSelect from '@/components/catalog/SortSelect';
import ProductGrid from '@/components/catalog/ProductGrid';
import Pagination from '@/components/catalog/Pagination';

interface SearchParams {
  brand?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  sort?: string;
  page?: string;
}

const EMPTY_PAGE = { content: [], totalElements: 0, totalPages: 0, number: 0, size: 20 };

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { slug } = await params;
  const sp = await searchParams;

  const apiParams: Record<string, string | number> = { category: slug };
  if (sp.brand) apiParams.brand = sp.brand;
  if (sp.minPrice) apiParams.minPrice = sp.minPrice;
  if (sp.maxPrice) apiParams.maxPrice = sp.maxPrice;
  if (sp.inStock) apiParams.inStock = sp.inStock;
  if (sp.sort) apiParams.sort = sp.sort;
  apiParams.page = sp.page ? parseInt(sp.page) : 0;
  apiParams.size = 20;

  const [productsData, brands, categories] = await Promise.all([
    fetchProductsServer(apiParams).catch(() => EMPTY_PAGE),
    fetchBrandsServer().catch(() => []),
    fetchCategoriesServer().catch(() => []),
  ]);

  const category = categories.find((c) => c.slug === slug);
  const title = category?.name ?? slug;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-[#1B6978] transition-colors">Главная</Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-[#1B6978] transition-colors">Каталог</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">{title}</span>
      </nav>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">{title}</h1>

      <div className="flex gap-8 items-start">
        <FilterSidebar brands={brands} categories={categories} />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-gray-500">
              Найдено:{' '}
              <span className="font-semibold text-gray-800">{productsData.totalElements}</span>
            </p>
            <SortSelect />
          </div>

          <ProductGrid products={productsData.content} />
          <Pagination totalPages={productsData.totalPages} currentPage={productsData.number} />
        </div>
      </div>
    </div>
  );
}
