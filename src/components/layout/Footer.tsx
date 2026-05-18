import Link from 'next/link';
import Image from 'next/image';

const COLUMNS = [
  {
    title: 'Каталог',
    links: [
      { label: 'Контактные линзы', href: '/catalog/kontaktnye-linzy' },
      { label: 'Солнцезащитные очки', href: '/catalog/solntsezashchitnye-ochki' },
      { label: 'Оправы', href: '/catalog/opravy' },
      { label: 'Аксессуары', href: '/catalog/aksessuary' },
      { label: 'Акции', href: '/catalog/aktsii' },
    ],
  },
  {
    title: 'Услуги',
    links: [
      { label: 'Проверка зрения', href: '/services/eye-exam' },
      { label: 'Запись онлайн', href: '/booking' },
      { label: 'Ремонт оправ', href: '/services/repair' },
      { label: 'Подбор линз', href: '/services/lens-fitting' },
    ],
  },
  {
    title: 'О компании',
    links: [
      { label: 'О нас', href: '/about' },
      { label: 'Наши салоны', href: '/stores' },
      { label: 'Вакансии', href: '/careers' },
      { label: 'Контакты', href: '/contacts' },
    ],
  },
  {
    title: 'Покупателям',
    links: [
      { label: 'Доставка', href: '/delivery' },
      { label: 'Оплата', href: '/payment' },
      { label: 'Возврат', href: '/returns' },
      { label: 'Бонусная программа', href: '/loyalty' },
      { label: 'Часто задаваемые вопросы', href: '/faq' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f3d48] text-white mt-auto">

      {/* Основной блок */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">

          {/* Логотип и описание */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <Image src="/logo.jpg" alt="Первая оптика" width={36} height={36} className="rounded-lg" />
              <span className="font-bold text-lg leading-tight">
                Первая<br />оптика
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed">
              Интернет-магазин очков и контактных линз. Запись на проверку зрения онлайн.
            </p>
            <a
              href="tel:+74951234567"
              className="mt-4 block text-[#7DC8E8] font-semibold hover:text-white transition-colors"
            >
              +7 (495) 123-45-67
            </a>
          </div>

          {/* Колонки ссылок */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-3 text-white/90">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Нижняя полоска */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Первая оптика. Все права защищены.</span>

          {/* Соцсети */}
          <div className="flex items-center gap-3">
            <a href="https://vk.com" target="_blank" rel="noopener noreferrer" aria-label="ВКонтакте"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white/70">
                <path d="M15.07 2H8.93C3.33 2 2 3.33 2 8.93v6.14C2 20.67 3.33 22 8.93 22h6.14C20.67 22 22 20.67 22 15.07V8.93C22 3.33 20.67 2 15.07 2zm2.95 13.27h-1.58c-.6 0-.78-.48-1.86-1.57-1-.96-1.4-.88-1.4-.88s-.18.12-.18.7v1.43c0 .39-.12.62-1.16.62-1.72 0-3.62-1.04-4.96-2.99C5.2 10.6 4.75 8.5 4.75 8.5s-.07-.18.07-.27l1.58-.01c.47 0 .65.21.83.71.9 2.6 2.4 4.88 3.02 4.88.23 0 .34-.11.34-.71V10.9c-.07-1.28-.74-1.38-.74-1.95 0-.28.23-.57.6-.57h2.49c.4 0 .54.21.54.66v3.54c0 .4.18.54.29.54.23 0 .43-.14 1.08-.8 1.07-1.2 1.82-3.05 1.82-3.05.1-.21.27-.4.73-.4h1.58c.47 0 .57.24.47.57-.2.92-2.1 3.6-2.1 3.6-.17.28-.23.4 0 .71.17.23.72.71 1.08 1.14.67.76 1.19 1.4 1.32 1.84.14.44-.08.67-.53.67z"/>
              </svg>
            </a>
            <a href="https://t.me" target="_blank" rel="noopener noreferrer" aria-label="Telegram"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white/70">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-1.69 7.96c-.12.58-.46.72-.93.45l-2.56-1.89-1.24 1.19c-.14.14-.25.25-.51.25l.18-2.59 4.71-4.25c.2-.18-.05-.28-.32-.1L7.8 14.77l-2.51-.78c-.55-.17-.56-.55.11-.81l9.82-3.79c.46-.17.86.11.42.41z"/>
              </svg>
            </a>
          </div>

          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Конфиденциальность</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Условия использования</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
