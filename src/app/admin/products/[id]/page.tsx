'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import ProductForm from '@/components/admin/ProductForm';
import { updateProduct, type ProductCreatePayload } from '@/lib/adminService';
import { fetchProductBySlugServer } from '@/lib/serverCatalog';
import { api } from '@/lib/api';
import type { ApiProductDetail } from '@/lib/catalogService';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<ApiProductDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch by ID via admin — используем общий API
    api.get<ApiProductDetail>(`/api/v1/products/by-id/${id}`)
      .then((r) => setProduct(r.data))
      .catch(() => setError('Товар не найден'));
  }, [id]);

  async function handleSubmit(payload: ProductCreatePayload) {
    setLoading(true);
    setError('');
    try {
      await updateProduct(id, payload);
      router.push('/admin/products');
    } catch {
      setError('Не удалось сохранить товар.');
    } finally {
      setLoading(false);
    }
  }

  if (!product && !error) return <div className="p-8 text-gray-300">Загрузка...</div>;

  const initialData = product ? {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description ?? '',
    price: product.price,
    discountPrice: product.discountPrice ?? ('' as ''),
    sku: product.sku ?? '',
    badge: product.badge ?? '',
    imageUrls: product.imageUrls?.join('\n') ?? '',
    stockQuantity: product.stockQuantity,
    attributes: Object.entries(product.attributes ?? {}).map(([key, value]) => ({ key, value })),
  } : undefined;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products" className="p-2 rounded-lg hover:bg-gray-200 text-gray-500 transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Редактировать товар</h1>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {error && <p className="text-sm text-red-500 mb-4 p-3 bg-red-50 rounded-xl">{error}</p>}
        {initialData && <ProductForm initialData={initialData} onSubmit={handleSubmit} loading={loading} />}
      </div>
    </div>
  );
}
