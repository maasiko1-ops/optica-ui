'use client';

import Link from 'next/link';
import { XMarkIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { closeCart } from '@/store/uiSlice';
import { clearCart, setCart } from '@/store/cartSlice';
import { clearCartApi } from '@/lib/cartService';
import { formatPrice } from '@/lib/utils';
import CartItemRow from './CartItemRow';

export default function CartDrawer() {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((s) => s.ui.cartOpen);
  const { items, total } = useAppSelector((s) => s.cart);
  const user = useAppSelector((s) => s.auth.user);

  async function handleClear() {
    await clearCartApi();
    dispatch(clearCart());
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-50"
          onClick={() => dispatch(closeCart())}
        />
      )}

      {/* Панель */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Шапка */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800 text-lg">Корзина</h2>
          {items.length > 0 && (
            <button
              onClick={handleClear}
              className="text-xs text-gray-400 hover:text-[#E63946] transition-colors"
            >
              Очистить
            </button>
          )}
          <button
            onClick={() => dispatch(closeCart())}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors ml-2"
          >
            <XMarkIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Содержимое */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBagIcon className="w-16 h-16 text-gray-200" />
              <p className="text-gray-400 font-medium">Корзина пуста</p>
              <button
                onClick={() => dispatch(closeCart())}
                className="text-sm text-[#1B6978] hover:underline"
              >
                Перейти в каталог →
              </button>
            </div>
          ) : (
            <div>
              {items.map((item) => (
                <CartItemRow key={item.productId} item={item} />
              ))}
            </div>
          )}
        </div>

        {/* Футер с итогом */}
        {items.length > 0 && (
          <div className="px-5 py-5 border-t border-gray-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-sm">Итого</span>
              <span className="text-xl font-bold text-gray-800">{formatPrice(total)}</span>
            </div>

            {user ? (
              <Link
                href="/checkout"
                onClick={() => dispatch(closeCart())}
                className="block w-full text-center py-3.5 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors"
              >
                Оформить заказ
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => dispatch(closeCart())}
                className="block w-full text-center py-3.5 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors"
              >
                Войти для оформления
              </Link>
            )}

            <Link
              href="/cart"
              onClick={() => dispatch(closeCart())}
              className="block w-full text-center py-3 rounded-2xl border border-gray-200 text-sm text-gray-600 hover:border-[#1B6978] transition-colors"
            >
              Открыть корзину
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
