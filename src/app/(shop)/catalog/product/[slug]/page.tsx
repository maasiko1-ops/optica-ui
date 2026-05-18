import Link from 'next/link';
import { notFound } from 'next/navigation';
import { StarIcon } from '@heroicons/react/24/solid';
import { fetchProductBySlugServer } from '@/lib/serverCatalog';
import { formatPrice } from '@/lib/utils';
import ImageGallery from '@/components/catalog/ImageGallery';
import AddToCartButton from '@/components/catalog/AddToCartButton';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const product = await fetchProductBySlugServer(slug);
    return {
      title: product.metaTitle ?? `${product.name} | Первая оптика`,
      description: product.metaDescription ?? product.description ?? undefined,
    };
  } catch {
    return { title: 'Товар не найден' };
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let product;
  try {
    product = await fetchProductBySlugServer(slug);
  } catch {
    notFound();
  }

  const images = product.imageUrls?.length ? product.imageUrls : (product.primaryImageUrl ? [product.primaryImageUrl] : []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-[#1B6978] transition-colors">Главная</Link>
        <span>/</span>
        <Link href="/catalog" className="hover:text-[#1B6978] transition-colors">Каталог</Link>
        <span>/</span>
        <Link
          href={`/catalog/${product.category.slug}`}
          className="hover:text-[#1B6978] transition-colors"
        >
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-gray-800 font-medium line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
        {/* Left — images */}
        <ImageGallery images={images} productName={product.name} />

        {/* Right — info */}
        <div className="flex flex-col gap-4">
          {/* Brand */}
          {product.brandName && (
            <Link
              href={`/catalog?brand=${product.brand?.slug}`}
              className="text-sm text-[#1B6978] font-medium hover:underline w-fit"
            >
              {product.brandName}
            </Link>
          )}

          {/* Name */}
          <h1 className="text-2xl font-bold text-gray-800 leading-snug">{product.name}</h1>

          {/* Rating placeholder */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="w-4 h-4 text-amber-400" />
            ))}
            <span className="text-sm text-gray-400 ml-1">5.0</span>
          </div>

          {/* SKU */}
          {product.sku && (
            <p className="text-xs text-gray-400">Арт.: {product.sku}</p>
          )}

          {/* Price */}
          <div className="py-4 border-t border-b border-gray-100">
            {product.discountPrice ? (
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-[#1B6978]">
                  {formatPrice(product.discountPrice)}
                </span>
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm font-bold text-[#E63946] bg-red-50 px-2 py-0.5 rounded-full">
                  -{Math.round((1 - product.discountPrice / product.price) * 100)}%
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-gray-800">{formatPrice(product.price)}</span>
            )}

            <p className={`text-sm mt-1 ${product.inStock ? 'text-emerald-600' : 'text-gray-400'}`}>
              {product.inStock
                ? `В наличии: ${product.stockQuantity} шт.`
                : 'Нет в наличии'}
            </p>
          </div>

          {/* Add to cart */}
          <AddToCartButton product={product} />

          {/* Attributes */}
          {product.attributes && Object.keys(product.attributes).length > 0 && (
            <div className="mt-2">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Характеристики</h3>
              <table className="w-full text-sm">
                <tbody>
                  {Object.entries(product.attributes).map(([key, value]) => (
                    <tr key={key} className="border-t border-gray-50">
                      <td className="py-2 pr-4 text-gray-400 w-1/2">{key}</td>
                      <td className="py-2 text-gray-700 font-medium">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Description */}
          {product.description && (
            <div className="mt-2">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Описание</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
