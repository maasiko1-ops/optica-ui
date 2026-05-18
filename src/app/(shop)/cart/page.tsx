'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBagIcon } from '@heroicons/react/24/outline';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { setCart, clearCart } from '@/store/cartSlice';
import { fetchCartApi, clearCartApi } from '@/lib/cartService';
import { formatPrice } from '@/lib/utils';
import CartItemRow from '@/components/cart/CartItemRow';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const { items, total } = useAppSelector((s) => s.cart);
  const user = useAppSelector((s) => s.auth.user);

  useEffect(() => {
    if (!user) return;
    fetchCartApi()
      .then((cart) => dispatch(setCart(cart)))
      .catch(() => {});
  }, [user, dispatch]);

  async function handleClear() {
    await clearCartApi();
    dispatch(clearCart());
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingBagIcon className="w-20 h-20 text-gray-200 mx-auto mb-4" />
        <h1 className="text-xl font-bold text-gray-800 mb-2">Войдите, чтобы видеть корзину</h1>
        <p className="text-gray-400 mb-6 text-sm">Корзина сохраняется для авторизованных пользователей</p>
        <Link
          href="/login"
          className="inline-block px-8 py-3 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors"
        >
          Войти
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <ShoppingBagIcon className="w-20 h-20 text-gray-200 mx-auto mb-4" />
        <h1 className="text-xl font-bold text-gray-800 mb-2">Корзина пуста</h1>
        <p className="text-gray-400 mb-6 text-sm">Добавьте товары из каталога</p>
        <Link
          href="/catalog"
          className="inline-block px-8 py-3 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors"
        >
          Перейти в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-[#1B6978]">Главная</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Корзина</span>
      </nav>

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Корзина</h1>
        <button onClick={handleClear} className="text-sm text-gray-400 hover:text-[#E63946] transition-colors">
          Очистить всё
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Список товаров */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm">
          {items.map((item) => (
            <CartItemRow key={item.productId} item={item} />
          ))}
        </div>

        {/* Итог */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4 sticky top-24">
            <h2 className="font-bold text-gray-800 text-lg">Итого</h2>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Товаров ({items.reduce((s, i) => s + i.quantity, 0)} шт.)</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Доставка</span>
                <span className="text-emerald-600 font-medium">Бесплатно</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-gray-800">
              <span>К оплате</span>
              <span className="text-xl text-[#1B6978]">{formatPrice(total)}</span>
            </div>

            <Link
              href="/checkout"
              className="block w-full text-center py-3.5 rounded-2xl bg-[#1B6978] text-white font-semibold hover:bg-[#134e59] transition-colors"
            >
              Оформить заказ
            </Link>

            <Link
              href="/catalog"
              className="block w-full text-center py-3 rounded-2xl border border-gray-200 text-sm text-gray-600 hover:border-[#1B6978] transition-colors"
            >
              Продолжить покупки
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
