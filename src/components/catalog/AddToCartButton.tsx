'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingCartIcon, MinusIcon, PlusIcon } from '@heroicons/react/24/outline';
import { CheckIcon } from '@heroicons/react/24/solid';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setCart } from '@/store/cartSlice';
import { openCart } from '@/store/uiSlice';
import { addToCartApi } from '@/lib/cartService';
import type { ApiProductDetail } from '@/lib/catalogService';

export default function AddToCartButton({ product }: { product: ApiProductDetail }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const user = useAppSelector((s) => s.auth.user);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  if (!product.inStock) {
    return (
      <div className="w-full py-3 rounded-2xl bg-gray-100 text-gray-400 text-center font-medium">
        Нет в наличии
      </div>
    );
  }

  async function handleAdd() {
    if (!user) {
      router.push('/login');
      return;
    }
    setLoading(true);
    try {
      const cart = await addToCartApi(product.id, qty);
      dispatch(setCart(cart));
      dispatch(openCart());
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex gap-3">
      {/* Количество */}
      <div className="flex items-center gap-1 border border-gray-200 rounded-xl px-2">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-800"
        >
          <MinusIcon className="w-3.5 h-3.5" />
        </button>
        <span className="w-6 text-center text-sm font-medium">{qty}</span>
        <button
          onClick={() => setQty((q) => Math.min(99, q + 1))}
          className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-800"
        >
          <PlusIcon className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Кнопка */}
      <button
        onClick={handleAdd}
        disabled={loading}
        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-white transition-all disabled:opacity-60 ${
          added ? 'bg-emerald-500' : 'bg-[#1B6978] hover:bg-[#134e59]'
        }`}
      >
        {added ? (
          <><CheckIcon className="w-5 h-5" />Добавлено</>
        ) : (
          <><ShoppingCartIcon className="w-5 h-5" />В корзину</>
        )}
      </button>
    </div>
  );
}
