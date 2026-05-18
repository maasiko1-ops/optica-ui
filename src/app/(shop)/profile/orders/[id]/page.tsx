'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import { fetchOrderById, type Order } from '@/lib/orderService';
import { formatPrice } from '@/lib/utils';

const STATUS_LABEL: Record<string, string> = {
  PENDING: 'Ожидает подтверждения',
  CONFIRMED: 'Подтверждён',
  SHIPPED: 'В пути',
  DELIVERED: 'Доставлен',
  CANCELLED: 'Отменён',
};
const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  CONFIRMED: 'bg-blue-50 text-blue-700 border-blue-200',
  SHIPPED: 'bg-purple-50 text-purple-700 border-purple-200',
  DELIVERED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  CANCELLED: 'bg-red-50 text-red-600 border-red-200',
};

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const isNew = searchParams.get('new') === '1';
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderById(id)
      .then(setOrder)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="max-w-3xl mx-auto px-4 py-8"><div className="animate-pulse space-y-3">{[1,2,3].map(i=><div key={i} className="bg-white rounded-2xl h-20"/>)}</div></div>;
  if (!order) return <div className="text-center py-20 text-gray-400">Заказ не найден</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-[#1B6978]">Главная</Link>
        <span>/</span>
        <Link href="/profile/orders" className="hover:text-[#1B6978]">Мои заказы</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium">#{order.id.slice(0, 8)}</span>
      </nav>

      {/* Успешное создание */}
      {isNew && (
        <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6">
          <CheckCircleIcon className="w-7 h-7 text-emerald-500 shrink-0" />
          <div>
            <p className="font-semibold text-emerald-800">Заказ успешно оформлен!</p>
            <p className="text-sm text-emerald-600">Мы свяжемся с вами для подтверждения</p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Заказ #{order.id.slice(0, 8)}
        </h1>
        <span className={`text-sm font-medium px-3 py-1.5 rounded-xl border ${STATUS_COLOR[order.status]}`}>
          {STATUS_LABEL[order.status]}
        </span>
      </div>

      <div className="space-y-4">
        {/* Товары */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-4">Состав заказа</h2>
          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.productId} className="flex justify-between items-center text-sm">
                <div>
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <p className="text-gray-400">
                    {formatPrice(item.discountPrice ?? item.price)} × {item.quantity}
                  </p>
                </div>
                <span className="font-bold text-gray-800">{formatPrice(item.subtotal)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold">
            <span>Итого</span>
            <span className="text-[#1B6978] text-lg">{formatPrice(order.total)}</span>
          </div>
        </div>

        {/* Доставка */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-3">Доставка</h2>
          <div className="text-sm text-gray-600 space-y-1">
            <p><span className="text-gray-400">Получатель:</span> {order.firstName} {order.lastName}</p>
            <p><span className="text-gray-400">Телефон:</span> {order.phone}</p>
            <p><span className="text-gray-400">Адрес:</span> {order.city}, {order.street}, д.{order.building}
              {order.apartment && `, кв.${order.apartment}`}
              {order.zipCode && ` (${order.zipCode})`}
            </p>
            <p><span className="text-gray-400">Способ:</span> {order.deliveryMethod === 'COURIER' ? '🚚 Курьером' : '🏪 Самовывоз'}</p>
            <p><span className="text-gray-400">Оплата:</span> {order.paymentMethod === 'CARD_ONLINE' ? '💳 Онлайн' : '💵 При получении'}</p>
            {order.comment && <p><span className="text-gray-400">Комментарий:</span> {order.comment}</p>}
          </div>
        </div>

        <div className="text-center text-xs text-gray-400">
          Заказ создан {new Date(order.createdAt).toLocaleString('ru-RU')}
        </div>
      </div>
    </div>
  );
}
