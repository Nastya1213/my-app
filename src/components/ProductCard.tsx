'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useCartStore } from '@/store/cartStore';

const FALLBACK_IMAGE = '/fallback-bouquet.png';
const DIRECTUS_URL = 'http://localhost:8055';

interface Product {
  id: number;
  name: string;
  price: number;
  image?: {
    id: string;
  } | null;
  variant?: 'grid' | 'carousel';
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  variant = 'grid',
}: Product) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { items, addItem, increase } = useCartStore();

  const cartItem = useMemo(
    () => items.find((item) => item.id === id),
    [items, id]
  );

  const quantity = cartItem?.quantity ?? 0;

  const imgSrc = image?.id
    ? `${DIRECTUS_URL}/assets/${image.id}`
    : FALLBACK_IMAGE;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (cartItem) {
      increase(id);
    } else {
      addItem({ id, name, price, image: imgSrc });
    }
  };

  const isCarousel = variant === 'carousel';

  return (
    <Link href={`/product/${id}`} className="block h-full">
      <div
        className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-[28px] border border-[#dbe4e6] bg-white shadow-[0_18px_50px_rgba(48,51,55,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(1,169,180,0.14)] ${
          isCarousel ? 'h-[430px] sm:h-[460px]' : 'h-full'
        }`}
      >
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-white/85 text-[#667178] shadow-sm backdrop-blur-sm transition hover:text-red-500"
          aria-label="Добавить в избранное"
        >
          <Heart
            className={`h-5 w-5 ${
              isFavorite
                ? 'fill-red-500 text-red-500'
                : 'text-current'
            }`}
          />
        </button>

        <div
          className={`relative overflow-hidden bg-[#f4f8f8] ${
            isCarousel ? 'h-[300px] sm:h-[328px]' : 'aspect-[4/5]'
          }`}
        >
          <Image
            src={imgSrc}
            alt={name}
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent" />
          <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 font-federo text-sm text-[#303337] shadow-sm backdrop-blur-sm">
            {price} ₽
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 pr-20">
          <p className="font-federo text-xs uppercase tracking-[0.18em] text-[#01A9B4]">
            Букет
          </p>
          <h3 className="mt-2 line-clamp-2 font-federo text-xl leading-tight text-[#303337]">
            {name}
          </h3>
        </div>

        <button
          onClick={handleAddToCart}
          className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#51A8B1] text-white shadow-[0_14px_34px_rgba(1,169,180,0.24)] transition hover:scale-105"
          aria-label="Добавить в корзину"
        >
          <ShoppingCart className="h-6 w-6" />
          {quantity > 0 && (
            <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#01A9B4]">
              {quantity}
            </span>
          )}
        </button>
      </div>
    </Link>
  );
}
