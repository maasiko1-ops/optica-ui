'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import ProductCard from './ProductCard';
import type { ApiProduct } from '@/lib/catalogService';

export default function ProductCarousel({ products }: { products: ApiProduct[] }) {
  if (products.length === 0) {
    return <p className="text-sm text-gray-400 py-4">Товары не найдены</p>;
  }

  return (
    <Swiper
      modules={[Navigation]}
      navigation
      slidesPerView={2}
      spaceBetween={12}
      breakpoints={{
        640: { slidesPerView: 3 },
        1024: { slidesPerView: 4 },
        1280: { slidesPerView: 5 },
      }}
      className="products-swiper"
    >
      {products.map((product) => (
        <SwiperSlide key={product.id}>
          <ProductCard product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
