'use client';

import Image from 'next/image';
import { useState } from 'react';

interface Props {
  images: string[];
  productName: string;
}

export default function ImageGallery({ images, productName }: Props) {
  const [selected, setSelected] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center text-7xl">
        👓
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden">
        <Image
          src={images[selected]}
          alt={productName}
          fill
          className="object-contain p-6"
          priority
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((url, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`relative w-16 h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${
                i === selected ? 'border-[#1B6978]' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <Image src={url} alt={`${productName} ${i + 1}`} fill className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
