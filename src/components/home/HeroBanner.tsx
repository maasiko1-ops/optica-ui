'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Link from 'next/link';

/* ─── Иллюстрации ─────────────────────────────────────────── */

function LensIllustration() {
  return (
    <svg viewBox="0 0 420 420" fill="none" className="w-full h-full" aria-hidden>
      {/* Внешнее кольцо радужки */}
      <circle cx="210" cy="210" r="180" stroke="white" strokeOpacity=".08" strokeWidth="2" />
      <circle cx="210" cy="210" r="155" stroke="white" strokeOpacity=".12" strokeWidth="1.5" />
      {/* Радужка */}
      <circle cx="210" cy="210" r="130" fill="url(#iris)" />
      {/* Зрачок */}
      <circle cx="210" cy="210" r="58" fill="#0a1f25" />
      {/* Блик */}
      <ellipse cx="178" cy="178" rx="22" ry="14" fill="white" fillOpacity=".45" transform="rotate(-30 178 178)" />
      <ellipse cx="195" cy="188" rx="7" ry="4" fill="white" fillOpacity=".25" transform="rotate(-30 195 188)" />
      {/* Контактная линза — тонкое стеклянное кольцо */}
      <circle cx="210" cy="210" r="128" stroke="url(#lensStroke)" strokeWidth="3" fill="none" strokeOpacity=".7" />
      <circle cx="210" cy="210" r="122" stroke="white" strokeWidth="1" strokeDasharray="4 6" strokeOpacity=".3" fill="none" />
      {/* Декоративные орбиты */}
      <circle cx="210" cy="210" r="200" stroke="white" strokeOpacity=".04" strokeWidth="1" />
      {/* Маленькие кружки */}
      <circle cx="60"  cy="100" r="6"  fill="white" fillOpacity=".15" />
      <circle cx="370" cy="130" r="4"  fill="white" fillOpacity=".12" />
      <circle cx="50"  cy="310" r="8"  fill="white" fillOpacity=".10" />
      <circle cx="380" cy="320" r="5"  fill="white" fillOpacity=".14" />
      <defs>
        <radialGradient id="iris" cx="42%" cy="42%" r="58%">
          <stop offset="0%"   stopColor="#7DC8E8" />
          <stop offset="40%"  stopColor="#1B6978" />
          <stop offset="100%" stopColor="#0a2d36" />
        </radialGradient>
        <linearGradient id="lensStroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#7DC8E8" />
          <stop offset="100%" stopColor="white"   stopOpacity=".6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SunglassesIllustration() {
  return (
    <svg viewBox="0 0 480 280" fill="none" className="w-full h-full" aria-hidden>
      {/* Оправа — левая линза */}
      <rect x="20"  y="60" width="190" height="145" rx="72"  fill="url(#leftLens)"  stroke="url(#frameGrad)" strokeWidth="10" />
      {/* Оправа — правая линза */}
      <rect x="270" y="60" width="190" height="145" rx="72"  fill="url(#rightLens)" stroke="url(#frameGrad)" strokeWidth="10" />
      {/* Перемычка */}
      <path d="M210 130 Q240 118 270 130" stroke="url(#frameGrad)" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Дужки */}
      <path d="M20 105 Q0 105 0 132"   stroke="url(#frameGrad)" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M460 105 Q480 105 480 132" stroke="url(#frameGrad)" strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* Блики на линзах */}
      <ellipse cx="90"  cy="105" rx="38" ry="18" fill="white" fillOpacity=".18" transform="rotate(-20 90 105)" />
      <ellipse cx="380" cy="105" rx="38" ry="18" fill="white" fillOpacity=".18" transform="rotate(-20 380 105)" />
      <ellipse cx="75"  cy="118" rx="14" ry="6"  fill="white" fillOpacity=".10" transform="rotate(-20 75 118)" />
      {/* Декор */}
      <circle cx="430" cy="30"  r="5" fill="white" fillOpacity=".25" />
      <circle cx="50"  cy="250" r="7" fill="white" fillOpacity=".18" />
      <circle cx="460" cy="240" r="4" fill="white" fillOpacity=".20" />
      <defs>
        <linearGradient id="leftLens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#1a1a2e" />
          <stop offset="100%" stopColor="#0f3460" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="rightLens" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#1a1a2e" />
          <stop offset="100%" stopColor="#16213e" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="frameGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#d4a843" />
          <stop offset="50%"  stopColor="#f0c060" />
          <stop offset="100%" stopColor="#b8860b" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function EyeExamIllustration() {
  return (
    <svg viewBox="0 0 400 400" fill="none" className="w-full h-full" aria-hidden>
      {/* Таблица проверки зрения */}
      <rect x="100" y="20" width="200" height="290" rx="12" fill="white" fillOpacity=".08" stroke="white" strokeOpacity=".15" strokeWidth="1.5" />
      {/* Строки букв — имитация таблицы Снеллена */}
      {[
        { y: 60,  size: 28, text: 'Е' },
        { y: 100, size: 22, text: 'ФП' },
        { y: 135, size: 17, text: 'ТОЗ' },
        { y: 165, size: 13, text: 'ЛПЕД' },
        { y: 191, size: 11, text: 'ПЕЦФД' },
        { y: 215, size:  9, text: 'ЕДФCZP' },
        { y: 237, size:  8, text: 'FELOPZD' },
      ].map((row) => (
        <text
          key={row.y}
          x="200"
          y={row.y}
          textAnchor="middle"
          fontSize={row.size}
          fontFamily="monospace"
          fontWeight="700"
          fill="white"
          fillOpacity=".75"
          letterSpacing="4"
        >
          {row.text}
        </text>
      ))}
      {/* Красная стрелка-указатель */}
      <line x1="60" y1="165" x2="98" y2="165" stroke="#E63946" strokeWidth="2.5" strokeLinecap="round" />
      <polygon points="98,160 110,165 98,170" fill="#E63946" />
      {/* Окружность — линза очков / прибор */}
      <circle cx="200" cy="330" r="50" stroke="white" strokeOpacity=".20" strokeWidth="2" fill="none" />
      <circle cx="200" cy="330" r="35" stroke="white" strokeOpacity=".30" strokeWidth="1.5" fill="white" fillOpacity=".05" />
      <circle cx="200" cy="330" r="4"  fill="white" fillOpacity=".40" />
      {/* Перекрестие */}
      <line x1="200" y1="285" x2="200" y2="375" stroke="white" strokeOpacity=".20" strokeWidth="1" />
      <line x1="155" y1="330" x2="245" y2="330" stroke="white" strokeOpacity=".20" strokeWidth="1" />
      {/* Мелкие детали */}
      <circle cx="340" cy="60"  r="5" fill="white" fillOpacity=".15" />
      <circle cx="60"  cy="300" r="7" fill="white" fillOpacity=".12" />
      <circle cx="360" cy="340" r="4" fill="white" fillOpacity=".18" />
    </svg>
  );
}

/* ─── Конфиг баннеров ─────────────────────────────────────── */

const BANNERS = [
  {
    id: '1',
    tag: 'Контактные линзы',
    title: 'Линзы с доставкой\nза 1 день',
    subtitle: 'ACUVUE, Dailies, Biofinity — всегда в наличии. Бесплатная доставка от 1 500 ₽',
    cta: 'Выбрать линзы',
    href: '/catalog/kontaktnye-linzy',
    bg: 'from-[#0d3540] via-[#1B6978] to-[#134e59]',
    illustration: <LensIllustration />,
  },
  {
    id: '2',
    tag: 'Коллекция 2026',
    title: 'Солнцезащитные\nочки',
    subtitle: 'Ray-Ban, Polaroid, Tommy Hilfiger — новые модели уже в каталоге',
    cta: 'Смотреть коллекцию',
    href: '/catalog/solntsezashchitnye-ochki',
    bg: 'from-[#1a1a2e] via-[#16213e] to-[#0f3460]',
    illustration: <SunglassesIllustration />,
  },
  {
    id: '3',
    tag: 'Бесплатно',
    title: 'Проверка зрения\nонлайн-запись',
    subtitle: 'Опытные офтальмологи. Современное оборудование. Без очереди.',
    cta: 'Записаться',
    href: '/booking',
    bg: 'from-[#1C4532] via-[#276749] to-[#2d6a4f]',
    illustration: <EyeExamIllustration />,
  },
];

/* ─── Компонент ───────────────────────────────────────────── */

export default function HeroBanner() {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="hero-swiper"
      >
        {BANNERS.map((b) => (
          <SwiperSlide key={b.id}>
            <div className={`relative bg-gradient-to-r ${b.bg} h-[360px] md:h-[460px] overflow-hidden`}>

              {/* Фоновый паттерн — сетка точек */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.06]" aria-hidden>
                <defs>
                  <pattern id={`dots-${b.id}`} x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="white" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#dots-${b.id})`} />
              </svg>

              {/* Большой декоративный круг справа */}
              <div className="absolute -right-24 -top-24 w-[500px] h-[500px] rounded-full bg-white opacity-[0.04]" />
              <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 w-[350px] h-[350px] rounded-full bg-white opacity-[0.04]" />

              {/* Иллюстрация справа */}
              <div className="absolute right-0 top-0 h-full w-1/2 md:w-[45%] flex items-center justify-center pr-8 md:pr-16 opacity-90">
                {b.illustration}
              </div>

              {/* Текст слева */}
              <div className="relative z-10 h-full flex items-center px-8 md:px-16 lg:px-24">
                <div className="max-w-md">
                  <span className="inline-block text-xs font-semibold uppercase tracking-widest text-white/60 border border-white/20 rounded-full px-3 py-1 mb-4">
                    {b.tag}
                  </span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 whitespace-pre-line">
                    {b.title}
                  </h2>
                  <p className="text-white/70 text-sm md:text-base mb-8 leading-relaxed max-w-sm">
                    {b.subtitle}
                  </p>
                  <Link
                    href={b.href}
                    className="inline-flex items-center gap-2 bg-white text-[#1B6978] font-semibold px-6 py-3 rounded-xl text-sm hover:bg-[#7DC8E8] transition-colors"
                  >
                    {b.cta}
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </Link>
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
