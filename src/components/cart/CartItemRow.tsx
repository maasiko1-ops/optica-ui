'use client';

import Image from 'next/image';
import { MinusIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setCart, removeItem } from '@/store/cartSlice';
import { updateCartItemApi, removeCartItemApi } from '@/lib/cartService';
import { formatPrice } from '@/lib/utils';
import type { CartItem } from '@/store/cartSlice';

export default function CartItemRow({ item }: { item: CartItem }) {
  const dispatch = useAppDispatch();
  const effectivePrice = item.discountPrice ?? item.price;

  async function handleQty(delta: number) {
    const next = item.quantity + delta;
    if (next < 1) return;
    const cart = await updateCartItemApi(item.productId, next);
    dispatch(setCart(cart));
  }

  async function handleRemove() {
    const cart = await removeCartItemApi(item.productId);
    dispatch(setCart(cart));
  }

  return (
    <div className="flex gap-3 py-4 border-b border-gray-100 last:border-0">
      {/* Картинка */}
      <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-gray-50">
        {item.imageUrl ? (
          <Image src={item.imageUrl} alt={item.name} fill className="object-contain p-1" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-2xl">👓</div>
        )}
      </div>

      {/* Инфо */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug">{item.name}</p>
        <p className="text-sm font-bold text-[#1B6978] mt-0.5">
          {formatPrice(effectivePrice)}
          {item.discountPrice && (
            <span className="text-xs text-gray-400 line-through ml-1.5">{formatPrice(item.price)}</span>
          )}
        </p>

        {/* Количество */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center border border-gray-200 rounded-lg">
            <button
              onClick={() => handleQty(-1)}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-800"
            >
              <MinusIcon className="w-3 h-3" />
            </button>
            <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
            <button
              onClick={() => handleQty(1)}
              className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-gray-800"
            >
              <PlusIcon className="w-3 h-3" />
            </button>
          </div>

          <button onClick={handleRemove} className="ml-auto text-gray-300 hover:text-[#E63946] transition-colors">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
