'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useAppSelector } from '@/hooks/useAppSelector';
import {
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { useDebounce } from '@/hooks/useDebounce';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { logout as logoutAction } from '@/store/authSlice';
import { openCart } from '@/store/uiSlice';
import { logout as logoutApi } from '@/lib/authService';
import Cookies from 'js-cookie';

export default function Header() {
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const debouncedQuery = useDebounce(query);

  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((s) => s.cart.items);
  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const wishlistCount = useAppSelector((s) => s.wishlist.productIds.length);
  const user = useAppSelector((s) => s.auth.user);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-4">

        {/* Логотип */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image src="/logo.jpg" alt="Первая оптика" width={40} height={40} className="rounded-lg object-contain" />
          <span className="hidden sm:block font-bold text-[#1B6978] text-lg leading-tight">
            Первая<br />оптика
          </span>
        </Link>

        {/* Поиск */}
        <div className="flex-1 max-w-xl mx-auto relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск очков, линз, брендов..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-[#1B6978] focus:bg-white transition-colors"
          />
          {debouncedQuery && (
            <div className="absolute top-full mt-1 w-full bg-white rounded-xl shadow-lg border border-gray-100 p-2 text-sm text-gray-500">
              Поиск: «{debouncedQuery}»…
            </div>
          )}
        </div>

        {/* Иконки */}
        <div className="flex items-center gap-1">

          {/* Избранное */}
          <Link href="/profile/favorites" className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors group">
            <HeartIcon className="w-6 h-6 text-gray-600 group-hover:text-[#E63946] transition-colors" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#E63946] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </Link>

          {/* Корзина */}
          <button
            onClick={() => dispatch(openCart())}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors group"
          >
            <ShoppingCartIcon className="w-6 h-6 text-gray-600 group-hover:text-[#1B6978] transition-colors" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-[#E63946] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          {/* Кабинет */}
          {user ? (
            <div className="relative group">
              <button className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <UserIcon className="w-6 h-6 text-[#1B6978]" />
                <span className="hidden lg:block text-sm font-medium text-[#1B6978] max-w-[90px] truncate">
                  {user.firstName}
                </span>
              </button>
              {/* Дропдаун */}
              <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                <Link href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Мой профиль</Link>
                <Link href="/profile/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Мои заказы</Link>
                {user.roles.includes('ROLE_ADMIN') && (
                  <Link href="/admin" className="block px-4 py-2 text-sm text-[#1B6978] font-medium hover:bg-gray-50">Админ-панель</Link>
                )}
                <hr className="my-1 border-gray-100" />
                <button
                  onClick={async () => {
                    const rt = Cookies.get('refresh_token') ?? '';
                    await logoutApi(rt);
                    dispatch(logoutAction());
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50"
                >
                  Выйти
                </button>
              </div>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-1.5 p-2 rounded-lg hover:bg-gray-100 transition-colors group">
              <UserIcon className="w-6 h-6 text-gray-600 group-hover:text-[#1B6978] transition-colors" />
              <span className="hidden lg:block text-sm text-gray-700">Войти</span>
            </Link>
          )}

          {/* Бургер (мобайл) */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors ml-1"
          >
            {mobileOpen
              ? <XMarkIcon className="w-6 h-6 text-gray-600" />
              : <Bars3Icon className="w-6 h-6 text-gray-600" />
            }
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-2">
          {['Контактные линзы', 'Солнцезащитные очки', 'Оправы', 'Аксессуары', 'Акции'].map((item) => (
            <Link
              key={item}
              href={`/catalog/${item.toLowerCase().replace(/ /g, '-')}`}
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm text-gray-700 border-b border-gray-50 hover:text-[#1B6978]"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
