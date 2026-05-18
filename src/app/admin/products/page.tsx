'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PlusIcon, PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { fetchAdminProducts, deleteProduct } from '@/lib/adminService';
import { type ApiProduct } from '@/lib/catalogService';
import { formatPrice } from '@/lib/utils';

const BADGE_LABEL: Record<string, string> = { hit: 'Хит', new: 'Новинка', sale: 'Скидка' };

export default function AdminProductsPage() {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);

  async function load(p = 0) {
    setLoading(true);
    const res = await fetchAdminProducts(p).finally(() => setLoading(false));
    setProducts(res.content);
    setTotal(res.totalElements);
    setPage(res.number);
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Удалить «${name}»?`)) return;
    await deleteProduct(id);
    load(page);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Товары</h1>
          <p className="text-sm text-gray-400 mt-0.5">Всего: {total}</p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B6978] text-white text-sm font-medium hover:bg-[#134e59] transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          Добавить товар
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-300">Загрузка...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 text-left border-b border-gray-100 bg-gray-50">
                  <th className="px-5 py-3 font-medium">Товар</th>
                  <th className="px-5 py-3 font-medium">Бренд</th>
                  <th className="px-5 py-3 font-medium">Цена</th>
                  <th className="px-5 py-3 font-medium">Наличие</th>
                  <th className="px-5 py-3 font-medium">Бейдж</th>
                  <th className="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                          {p.primaryImageUrl ? (
                            <Image src={p.primaryImageUrl} alt={p.name} fill className="object-contain p-1" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-lg">👓</div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800 line-clamp-1">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-500">{p.brandName ?? '—'}</td>
                    <td className="px-5 py-3">
                      {p.discountPrice ? (
                        <div>
                          <p className="font-bold text-[#1B6978]">{formatPrice(p.discountPrice)}</p>
                          <p className="text-xs text-gray-400 line-through">{formatPrice(p.price)}</p>
                        </div>
                      ) : (
                        <p className="font-medium">{formatPrice(p.price)}</p>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${p.inStock ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-400'}`}>
                        {p.inStock ? `${p.stockQuantity} шт.` : 'Нет'}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {p.badge && (
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#1B6978]/10 text-[#1B6978]">
                          {BADGE_LABEL[p.badge] ?? p.badge}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/products/${p.id}`}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1B6978] transition-colors"
                        >
                          <PencilSquareIcon className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p.id, p.name)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#E63946] transition-colors"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Пагинация */}
        {total > 20 && (
          <div className="flex justify-center gap-2 p-4 border-t border-gray-100">
            <button onClick={() => load(page - 1)} disabled={page === 0}
              className="px-3 py-1.5 rounded-lg border text-sm disabled:opacity-40">← Назад</button>
            <span className="px-3 py-1.5 text-sm text-gray-500">Страница {page + 1}</span>
            <button onClick={() => load(page + 1)} disabled={(page + 1) * 20 >= total}
              className="px-3 py-1.5 rounded-lg border text-sm disabled:opacity-40">Вперёд →</button>
          </div>
        )}
      </div>
    </div>
  );
}
