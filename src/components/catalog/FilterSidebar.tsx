'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';
import type { ApiBrand, ApiCategory } from '@/lib/catalogService';

interface Props {
  brands: ApiBrand[];
  categories: ApiCategory[];
}

export default function FilterSidebar({ brands, categories }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentBrand = searchParams.get('brand');
  const currentCategory = searchParams.get('category');
  const minPrice = searchParams.get('minPrice') ?? '';
  const maxPrice = searchParams.get('maxPrice') ?? '';
  const inStock = searchParams.get('inStock') === 'true';

  const hasFilters = !!(currentBrand || currentCategory || minPrice || maxPrice || inStock);

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      params.delete('page');
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const content = (
    <div className="space-y-6">
      {/* Categories */}
      {categories.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Категория
          </p>
          <ul className="space-y-1">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <button
                  onClick={() =>
                    updateParam('category', currentCategory === cat.slug ? null : cat.slug)
                  }
                  className={`w-full text-left text-sm px-2.5 py-1.5 rounded-lg transition-colors ${
                    currentCategory === cat.slug
                      ? 'bg-[#1B6978] text-white font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Brands */}
      {brands.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Бренд
          </p>
          <ul className="space-y-2">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={currentBrand === brand.slug}
                    onChange={() =>
                      updateParam('brand', currentBrand === brand.slug ? null : brand.slug)
                    }
                    className="rounded border-gray-300 text-[#1B6978] focus:ring-[#1B6978] cursor-pointer"
                  />
                  <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                    {brand.name}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Price */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Цена, ₽
        </p>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="от"
            defaultValue={minPrice}
            onBlur={(e) => updateParam('minPrice', e.target.value || null)}
            className="w-full text-sm border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#1B6978]"
          />
          <input
            type="number"
            placeholder="до"
            defaultValue={maxPrice}
            onBlur={(e) => updateParam('maxPrice', e.target.value || null)}
            className="w-full text-sm border border-gray-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#1B6978]"
          />
        </div>
      </div>

      {/* In stock */}
      <label className="flex items-center gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          checked={inStock}
          onChange={() => updateParam('inStock', inStock ? null : 'true')}
          className="rounded border-gray-300 text-[#1B6978] focus:ring-[#1B6978] cursor-pointer"
        />
        <span className="text-sm text-gray-700 font-medium">Только в наличии</span>
      </label>

      {/* Reset */}
      {hasFilters && (
        <button
          onClick={() => router.push(pathname)}
          className="text-sm text-[#E63946] hover:underline"
        >
          Сбросить фильтры
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden flex items-center gap-2 text-sm font-medium text-gray-700 border border-gray-200 rounded-xl px-4 py-2 hover:border-[#1B6978] transition-colors mb-4"
      >
        <FunnelIcon className="w-4 h-4" />
        Фильтры
        {hasFilters && (
          <span className="bg-[#1B6978] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            !
          </span>
        )}
      </button>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-bold text-gray-800">Фильтры</h2>
              <button onClick={() => setMobileOpen(false)}>
                <XMarkIcon className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-52 shrink-0">{content}</aside>
    </>
  );
}
