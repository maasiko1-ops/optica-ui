'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBagIcon, CubeIcon, UsersIcon, BanknotesIcon,
  ClockIcon, ArrowRightIcon,
} from '@heroicons/react/24/outline';
import { fetchAdminStats, fetchAdminOrders, type AdminStats } from '@/lib/adminService';
import { type Order } from '@/lib/orderService';
import { formatPrice } from '@/lib/utils';

const STATUS_COLOR: Record<string, string> = {
  PENDING: 'bg-yellow-50 text-yellow-700',
  CONFIRMED: 'bg-blue-50 text-blue-700',
  SHIPPED: 'bg-purple-50 text-purple-700',
  DELIVERED: 'bg-emerald-50 text-emerald-700',
  CANCELLED: 'bg-red-50 text-red-600',
};
const STATUS_LABEL: Record<string, string> = {
  PENDING: 'Ожидает', CONFIRMED: 'Подтверждён',
  SHIPPED: 'В пути', DELIVERED: 'Доставлен', CANCELLED: 'Отменён',
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    fetchAdminStats().then(setStats).catch(() => {});
    fetchAdminOrders().then((o) => setOrders(o.slice(0, 6))).catch(() => {});
  }, []);

  const cards = [
    { label: 'Заказов', value: stats?.totalOrders ?? '—', icon: ShoppingBagIcon, color: 'bg-blue-500', href: '/admin/orders' },
    { label: 'Ожидают', value: stats?.pendingOrders ?? '—', icon: ClockIcon, color: 'bg-yellow-500', href: '/admin/orders' },
    { label: 'Выручка', value: stats ? formatPrice(stats.totalRevenue) : '—', icon: BanknotesIcon, color: 'bg-emerald-500', href: '/admin/orders' },
    { label: 'Товаров', value: stats?.totalProducts ?? '—', icon: CubeIcon, color: 'bg-violet-500', href: '/admin/products' },
    { label: 'Клиентов', value: stats?.totalUsers ?? '—', icon: UsersIcon, color: 'bg-rose-500', href: '#' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className={`w-10 h-10 rounded-xl ${c.color} flex items-center justify-center mb-3`}>
              <c.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-2xl font-bold text-gray-800">{c.value}</p>
            <p className="text-sm text-gray-400 mt-0.5">{c.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Последние заказы</h2>
          <Link href="/admin/orders" className="text-sm text-[#1B6978] flex items-center gap-1 hover:underline">
            Все заказы <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-400 text-left border-b border-gray-50">
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Покупатель</th>
                <th className="px-6 py-3 font-medium">Сумма</th>
                <th className="px-6 py-3 font-medium">Статус</th>
                <th className="px-6 py-3 font-medium">Дата</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 font-mono text-gray-400">#{o.id.slice(0, 8)}</td>
                  <td className="px-6 py-3 font-medium text-gray-700">{o.firstName} {o.lastName}</td>
                  <td className="px-6 py-3 font-bold text-[#1B6978]">{formatPrice(o.total)}</td>
                  <td className="px-6 py-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLOR[o.status]}`}>
                      {STATUS_LABEL[o.status]}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-gray-400">
                    {new Date(o.createdAt).toLocaleDateString('ru-RU')}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-300">Заказов нет</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
