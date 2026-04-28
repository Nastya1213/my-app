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
}

export default function ProductCard({ id, name, price, image }: Product) {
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

  return (
    <Link href={`/product/${id}`} className="block">
      <div className="group relative w-full max-w-sm bg-white cursor-pointer">
        {/* Избранное */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/70"
        >
          <Heart
            className={`w-6 h-6 ${
              isFavorite
                ? 'fill-red-500 text-red-500'
                : 'text-gray-500'
            }`}
          />
        </button>

        {/* Картинка */}
        <div className="aspect-[2/3] relative bg-gray-200 rounded-2xl overflow-hidden">
          <Image
            src={imgSrc}
            alt={name}
            fill
            unoptimized
            className="object-cover group-hover:scale-105 transition-transform"
          />
        </div>

        {/* Контент */}
        <div className="p-4">
          <h3 className="font-medium text-lg truncate">{name}</h3>
          <p className="text-lg">{price} ₽</p>
        </div>

        {/* Корзина */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 w-16 h-16 rounded-full bg-[#01A9B4] text-white flex items-center justify-center shadow-md transition hover:scale-105"
        >
          <ShoppingCart className="w-10 h-10" />
          {quantity > 0 && (
            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-white text-[#01A9B4] text-sm font-semibold flex items-center justify-center">
              {quantity}
            </span>
          )}
        </button>
      </div>
    </Link>
  );
}
