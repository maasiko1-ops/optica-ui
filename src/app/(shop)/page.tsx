import type { Metadata } from 'next';
import HeroBanner from '@/components/home/HeroBanner';
import CategoryShortcuts from '@/components/home/CategoryShortcuts';
import HitsSection from '@/components/home/HitsSection';
import PromoSection from '@/components/home/PromoSection';
import ServicesBlock from '@/components/home/ServicesBlock';
import NewArrivalsSection from '@/components/home/NewArrivalsSection';
import BrandsSection from '@/components/home/BrandsSection';
import BlogSection from '@/components/home/BlogSection';

export const metadata: Metadata = {
  title: 'Интернет-магазин очков и контактных линз',
  description:
    'Первая оптика — купить контактные линзы, солнцезащитные и корригирующие очки с доставкой. Бесплатная проверка зрения онлайн-запись.',
  openGraph: {
    title: 'Первая оптика — очки и линзы с доставкой',
    description: 'Контактные линзы ACUVUE, Dailies, Biofinity. Оправы и солнцезащитные очки ведущих брендов.',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryShortcuts />
      <HitsSection />
      <PromoSection />
      <ServicesBlock />
      <NewArrivalsSection />
      <BrandsSection />
      <BlogSection />
    </>
  );
}
