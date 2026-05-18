import Link from 'next/link';

const SHORTCUTS = [
  { label: 'Контактные линзы', href: '/catalog/kontaktnye-linzy', emoji: '👁' },
  { label: 'Солнцезащитные очки', href: '/catalog/solntsezashchitnye-ochki', emoji: '🕶' },
  { label: 'Оправы', href: '/catalog/opravy', emoji: '🥽' },
  { label: 'Для компьютера', href: '/catalog/kompyuternye-ochki', emoji: '💻' },
  { label: 'Акции', href: '/catalog/aktsii', emoji: '🏷' },
  { label: 'Записаться', href: '/booking', emoji: '📅' },
];

export default function CategoryShortcuts() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {SHORTCUTS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-2 min-w-[90px] group"
          >
            <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-2xl shadow-sm group-hover:shadow-md group-hover:border-[#1B6978]/30 transition-all">
              {item.emoji}
            </div>
            <span className="text-xs text-gray-600 text-center leading-tight font-medium group-hover:text-[#1B6978] transition-colors">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
