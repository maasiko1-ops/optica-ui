'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import ProductForm from '@/components/admin/ProductForm';
import { createProduct, type ProductCreatePayload } from '@/lib/adminService';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(payload: ProductCreatePayload) {
    setLoading(true);
    setError('');
    try {
      await createProduct(payload);
      router.push('/admin/products');
    } catch {
      setError('Не удалось создать товар. Проверьте данные.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/admin/products" className="p-2 rounded-lg hover:bg-gray-200 text-gray-500 transition-colors">
          <ArrowLeftIcon className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Новый товар</h1>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        {error && <p className="text-sm text-red-500 mb-4 p-3 bg-red-50 rounded-xl">{error}</p>}
        <ProductForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
}
