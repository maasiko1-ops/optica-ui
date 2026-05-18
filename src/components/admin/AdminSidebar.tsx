'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  HomeIcon, CubeIcon, ShoppingBagIcon,
  TagIcon, ArrowLeftIcon,
} from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

const MENU = [
  { label: 'Dashboard',  href: '/admin',          icon: HomeIcon,        exact: true },
  { label: 'Товары',     href: '/admin/products',  icon: CubeIcon,        exact: false },
  { label: 'Заказы',     href: '/admin/orders',    icon: ShoppingBagIcon, exact: false },
  { label: 'Категории',  href: '/admin/categories',icon: TagIcon,         exact: false },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="w-56 bg-[#0f3d48] text-white flex flex-col shrink-0 min-h-screen">
      <Link href="/admin" className="flex items-center gap-2 px-5 py-4 border-b border-white/10">
        <span className="font-bold text-sm">Первая оптика</span>
        <span className="text-xs text-white/40 ml-auto">Admin</span>
      </Link>

      <nav className="flex-1 py-4">
        {MENU.map(({ label, href, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 px-5 py-2.5 text-sm transition-colors',
              isActive(href, exact)
                ? 'bg-white/15 text-white font-medium border-r-2 border-white'
                : 'text-white/60 hover:bg-white/10 hover:text-white'
            )}
          >
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-white/40 hover:text-white/70 transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          На сайт
        </Link>
      </div>
    </aside>
  );
}
