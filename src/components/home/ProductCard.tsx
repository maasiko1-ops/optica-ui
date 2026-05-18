'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCartIcon, HeartIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { setCart } from '@/store/cartSlice';
import { openCart } from '@/store/uiSlice';
import { toggleWishlist } from '@/store/wishlistSlice';
import { useAppSelector } from '@/hooks/useAppSelector';
import { formatPrice } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { ApiProduct } from '@/lib/catalogService';
import { addToCartApi } from '@/lib/cartService';

const BADGE_LABEL: Record<string, string> = { hit: 'Хит', new: 'Новинка', sale: 'Скидка' };
const BADGE_COLOR: Record<string, string> = {
  hit:  'bg-[#1B6978] text-white',
  new:  'bg-emerald-500 text-white',
  sale: 'bg-[#E63946] text-white',
};

export default function ProductCard({ product }: { product: ApiProduct }) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector((s) => s.wishlist.productIds.includes(product.id));

  const discount = product.discountPrice
    ? Math.round((1 - product.discountPrice / product.price) * 100)
    : null;

  const badgeLabel = product.badge === 'sale' && discount
    ? `-${discount}%`
    : product.badge ? BADGE_LABEL[product.badge] ?? product.badge : null;

  const user = useAppSelector((s) => s.auth.user);

  async function handleAddToCart() {
    if (!user) return;
    try {
      const cart = await addToCartApi(product.id, 1);
      dispatch(setCart(cart));
      dispatch(openCart());
    } catch {
      // silent
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-shadow group flex flex-col">
      {/* Изображение */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <Link href={`/catalog/product/${product.slug}`}>
          <div className="relative h-48 w-full bg-gray-50">
            {product.primaryImageUrl ? (
              <Image
                src={product.primaryImageUrl}
                alt={product.name}
                fill
                className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-4xl">👓</div>
            )}
          </div>
        </Link>

        {/* Бейдж */}
        {badgeLabel && product.badge && (
          <span className={cn('absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full', BADGE_COLOR[product.badge] ?? 'bg-gray-400 text-white')}>
            {badgeLabel}
          </span>
        )}

        {/* Нет в наличии */}
        {!product.inStock && (
          <span className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full bg-gray-400 text-white">
            Нет в наличии
          </span>
        )}

        {/* Избранное */}
        <button
          onClick={() => dispatch(toggleWishlist(product.id))}
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <HeartIcon className={cn('w-4 h-4', isWishlisted ? 'fill-[#E63946] stroke-[#E63946]' : 'stroke-gray-400')} />
        </button>
      </div>

      {/* Контент */}
      <div className="p-3 flex flex-col flex-1 gap-1">
        {product.brandName && <p className="text-xs text-gray-400">{product.brandName}</p>}

        <Link
          href={`/catalog/product/${product.slug}`}
          className="text-sm font-medium text-gray-800 hover:text-[#1B6978] leading-snug line-clamp-2"
        >
          {product.name}
        </Link>

        {/* Рейтинг — пока заглушка 5 звёзд */}
        <div className="flex items-center gap-0.5 mt-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarSolid key={i} className="w-3 h-3 text-amber-400" />
          ))}
        </div>

        {/* Цена + кнопка */}
        <div className="flex items-center justify-between mt-auto pt-2">
          <div>
            {product.discountPrice ? (
              <>
                <p className="text-base font-bold text-[#1B6978]">{formatPrice(product.discountPrice)}</p>
                <p className="text-xs text-gray-400 line-through">{formatPrice(product.price)}</p>
              </>
            ) : (
              <p className="text-base font-bold text-gray-800">{formatPrice(product.price)}</p>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="w-8 h-8 rounded-xl bg-[#1B6978] text-white flex items-center justify-center hover:bg-[#134e59] transition-colors shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ShoppingCartIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
