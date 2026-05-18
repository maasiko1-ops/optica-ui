import Link from 'next/link';

const SERVICES = [
  {
    emoji: '👁',
    title: 'Проверка зрения',
    desc: 'Бесплатно для покупателей. Опытные офтальмологи',
    href: '/booking',
  },
  {
    emoji: '🚚',
    title: 'Бесплатная доставка',
    desc: 'При заказе от 1 500 ₽ по всей России',
    href: '/delivery',
  },
  {
    emoji: '🔧',
    title: 'Ремонт оправ',
    desc: 'Ремонт любой сложности в день обращения',
    href: '/services/repair',
  },
  {
    emoji: '💳',
    title: 'Бонусная программа',
    desc: 'До 10% бонусами с каждой покупки',
    href: '/loyalty',
  },
];

export default function ServicesBlock() {
  return (
    <section className="bg-white border-y border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {SERVICES.map((svc) => (
            <Link
              key={svc.title}
              href={svc.href}
              className="flex flex-col items-center text-center gap-3 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#1B6978]/10 flex items-center justify-center text-2xl group-hover:bg-[#1B6978]/20 transition-colors">
                {svc.emoji}
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm group-hover:text-[#1B6978] transition-colors">
                  {svc.title}
                </p>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{svc.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
