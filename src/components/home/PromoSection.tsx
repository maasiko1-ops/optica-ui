import Link from 'next/link';

const PROMOS = [
  {
    id: '1',
    title: 'Линзы ACUVUE',
    subtitle: 'Скидка до 30% на весь ассортимент',
    badge: '-30%',
    href: '/catalog/kontaktnye-linzy',
    bg: 'from-[#1B6978] to-[#0d3540]',
    textColor: 'text-white',
  },
  {
    id: '2',
    title: 'Солнечная коллекция',
    subtitle: 'Новинки 2026 года — Ray-Ban и Polaroid',
    badge: 'Новинки',
    href: '/catalog/solntsezashchitnye-ochki',
    bg: 'from-amber-500 to-orange-600',
    textColor: 'text-white',
  },
  {
    id: '3',
    title: 'Проверка зрения',
    subtitle: 'Бесплатно для всех покупателей',
    badge: '0 ₽',
    href: '/booking',
    bg: 'from-emerald-600 to-teal-700',
    textColor: 'text-white',
  },
  {
    id: '4',
    title: 'Растворы для линз',
    subtitle: 'Комплект из 2 флаконов по цене 1',
    badge: '1+1',
    href: '/catalog/aksessuary',
    bg: 'from-violet-600 to-purple-700',
    textColor: 'text-white',
  },
];

export default function PromoSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-xl font-bold text-gray-800 mb-5">Акции</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PROMOS.map((promo) => (
          <Link
            key={promo.id}
            href={promo.href}
            className={`bg-gradient-to-br ${promo.bg} ${promo.textColor} rounded-2xl p-6 flex items-center justify-between hover:opacity-90 transition-opacity group`}
          >
            <div>
              <p className="text-sm font-medium opacity-80 mb-1">{promo.subtitle}</p>
              <h3 className="text-xl font-bold leading-tight">{promo.title}</h3>
              <span className="mt-3 inline-block text-xs font-semibold underline underline-offset-2 opacity-80 group-hover:opacity-100">
                Подробнее →
              </span>
            </div>
            <div className="text-4xl font-black opacity-20 shrink-0 ml-4 leading-none">
              {promo.badge}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
