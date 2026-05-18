'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  {
    label: 'Контактные линзы',
    href: '/catalog/kontaktnye-linzy',
    children: ['Однодневные', 'Двухнедельные', 'Месячные', 'Цветные', 'Для астигматизма'],
  },
  {
    label: 'Солнцезащитные очки',
    href: '/catalog/solntsezashchitnye-ochki',
    children: ['Мужские', 'Женские', 'Детские', 'Спортивные'],
  },
  {
    label: 'Оправы',
    href: '/catalog/opravy',
    children: ['Мужские', 'Женские', 'Детские', 'Для спорта'],
  },
  {
    label: 'Очки для компьютера',
    href: '/catalog/kompyuternye-ochki',
    children: ['Мужские', 'Женские', 'Детские'],
  },
  {
    label: 'Аксессуары',
    href: '/catalog/aksessuary',
    children: ['Растворы', 'Контейнеры', 'Чехлы', 'Салфетки'],
  },
  {
    label: 'Акции',
    href: '/catalog/aktsii',
    children: [],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <nav className="hidden md:block bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children.length > 0 && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-1 px-3 py-3.5 text-sm font-medium border-b-2 transition-colors',
                  pathname.startsWith(item.href)
                    ? 'border-[#1B6978] text-[#1B6978]'
                    : 'border-transparent text-gray-700 hover:text-[#1B6978] hover:border-[#1B6978]/40'
                )}
              >
                {item.label}
                {item.children.length > 0 && (
                  <ChevronDownIcon className={cn('w-3.5 h-3.5 transition-transform', openMenu === item.label && 'rotate-180')} />
                )}
              </Link>

              {/* Мегаменю */}
              {item.children.length > 0 && openMenu === item.label && (
                <div className="absolute top-full left-0 mt-0 bg-white border border-gray-100 rounded-b-xl shadow-lg py-2 min-w-[200px] z-50">
                  {item.children.map((child) => (
                    <Link
                      key={child}
                      href={`${item.href}/${child.toLowerCase().replace(/ /g, '-')}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#1B6978]/5 hover:text-[#1B6978] transition-colors"
                    >
                      {child}
                    </Link>
                  ))}
                  <div className="mt-1 pt-1 border-t border-gray-100 px-4">
                    <Link
                      href={item.href}
                      className="text-xs text-[#1B6978] font-medium hover:underline"
                    >
                      Смотреть все →
                    </Link>
                  </div>
                </div>
              )}
            </li>
          ))}

          {/* Запись к врачу — выделенный пункт */}
          <li className="ml-auto">
            <Link
              href="/booking"
              className="flex items-center px-4 py-2 my-1.5 bg-[#1B6978] text-white text-sm font-medium rounded-lg hover:bg-[#134e59] transition-colors"
            >
              Записаться к врачу
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
