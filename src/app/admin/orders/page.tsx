'use client';

import { useEffect, useState } from 'react';
import { fetchAdminOrders, updateOrderStatus } from '@/lib/adminService';
import { type Order, type OrderStatus } from '@/lib/orderService';
import { formatPrice } from '@/lib/utils';

const STATUSES: OrderStatus[] = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
const STATUS_LABEL: Record<string, string> = {
  PENDING: 'Ожидает', CONFIRMED: 'Подтверждён',
  SHIPPED: 'В пути', DELIVERED: 'Доставлен', CANCELLED: 'Отменён',
};
const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-yellow-50 text-yellow-700',
  CONFIRMED: 'bg-blue-50 text-blue-700',
  SHIPPED: 'bg-purple-50 text-purple-700',
  DELIVERED: 'bg-emerald-50 text-emerald-700',
  CANCELLED: 'bg-red-50 text-red-600',
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('ALL');

  useEffect(() => {
    fetchAdminOrders().then(setOrders).finally(() => setLoading(false));
  }, []);

  async function handleStatus(orderId: string, status: OrderStatus) {
    const updated = await updateOrderStatus(orderId, status);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
  }

  const visible = filter === 'ALL' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Заказы</h1>

      {/* Фильтр по статусу */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {['ALL', ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`text-sm px-3 py-1.5 rounded-xl border transition-colors ${
              filter === s
                ? 'bg-[#1B6978] text-white border-[#1B6978]'
                : 'bg-white text-gray-600 border-gray-200 hover:border-[#1B6978]'
            }`}
          >
            {s === 'ALL' ? 'Все' : STATUS_LABEL[s]}
            {s !== 'ALL' && (
              <span className="ml-1.5 text-xs opacity-60">
                {orders.filter((o) => o.status === s).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-300">Загрузка...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 text-left border-b border-gray-100 bg-gray-50">
                  <th className="px-5 py-3 font-medium">ID</th>
                  <th className="px-5 py-3 font-medium">Покупатель</th>
                  <th className="px-5 py-3 font-medium">Адрес</th>
                  <th className="px-5 py-3 font-medium">Сумма</th>
                  <th className="px-5 py-3 font-medium">Дата</th>
                  <th className="px-5 py-3 font-medium">Статус</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((o) => (
                  <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="px-5 py-3 font-mono text-gray-400">#{o.id.slice(0, 8)}</td>
                    <td className="px-5 py-3">
                      <p className="font-medium text-gray-800">{o.firstName} {o.lastName}</p>
                      <p className="text-gray-400 text-xs">{o.phone}</p>
                    </td>
                    <td className="px-5 py-3 text-gray-500 text-xs">
                      {o.city}, {o.street} {o.building}
                    </td>
                    <td className="px-5 py-3 font-bold text-[#1B6978]">{formatPrice(o.total)}</td>
                    <td className="px-5 py-3 text-gray-400 text-xs">
                      {new Date(o.createdAt).toLocaleDateString('ru-RU')}
                    </td>
                    <td className="px-5 py-3">
                      <select
                        value={o.status}
                        onChange={(e) => handleStatus(o.id, e.target.value as OrderStatus)}
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-xl border cursor-pointer focus:outline-none ${STATUS_COLOR[o.status]} border-transparent`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {visible.length === 0 && (
                  <tr><td colSpan={6} className="px-5 py-10 text-center text-gray-300">Нет заказов</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
