'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAppSelector } from '@/hooks/useAppSelector';
import { fetchMyOrders, type Order } from '@/lib/orderService';
import { formatPrice } from '@/lib/utils';

const STATUS_LABEL: Record<string, string> = {
  PENDING: 'Ожидает',
  CONFIRMED: 'Подтверждён',
  SHIPPED: 'В пути',
  DELIVERED: 'Доставлен',
  CANCELLED: 'Отменён',
};
const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-yellow-50 text-yellow-700',
  CONFIRMED: 'bg-blue-50 text-blue-700',
  SHIPPED: 'bg-purple-50 text-purple-700',
  DELIVERED: 'bg-emerald-50 text-emerald-700',
  CANCELLED: 'bg-red-50 text-red-600',
};

export default function OrdersPage() {
  const user = useAppSelector((s) => s.auth.user);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    fetchMyOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <p className="text-gray-500 mb-4">Войдите, чтобы видеть заказы</p>
      <Link href="/login" className="inline-block px-8 py-3 rounded-2xl bg-[#1B6978] text-white font-semibold">Войти</Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-[#1B6978]">Главная</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">Мои заказы</span>
      </nav>

      <h1 className="text-2xl font-bold text-gray-800 mb-6">Мои заказы</h1>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-5 animate-pulse h-24" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 mb-4">У вас пока нет заказов</p>
          <Link href="/catalog" className="inline-block px-8 py-3 rounded-2xl bg-[#1B6978] text-white font-semibold">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              href={`/profile/orders/${order.id}`}
              className="block bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-gray-400">#{order.id.slice(0, 8)}</span>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLOR[order.status]}`}>
                    {STATUS_LABEL[order.status]}
                  </span>
                </div>
                <span className="font-bold text-[#1B6978]">{formatPrice(order.total)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span>{order.items.length} товар(а) · {order.city}, {order.street} {order.building}</span>
                <span>{new Date(order.createdAt).toLocaleDateString('ru-RU')}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
