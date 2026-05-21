'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from "@/components/Header/Header";
import { useCartStore } from '@/store/cartStore';

const FALLBACK_IMAGE = '/fallback-bouquet.png';

export default function CartPage() {
  const { items, removeItem, increase, decrease, totalPrice } = useCartStore();

  return (
    <div className="min-h-screen bg-white">
        <Header />
    
    <div className="max-w-6xl mx-auto py-16 px-4">
        
      <h1 className="text-3xl font-semibold mb-8 text-[#01A9B4]">Корзина</h1>

      {items.length === 0 ? (
        <p className="text-[#757575]">Корзина пуста</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Товары */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => {
              const imgSrc = item.image ?? FALLBACK_IMAGE;

              return (
                <div
                  key={item.id}
                  className="flex gap-6 border-b pb-6"
                >
                  <div className="relative w-32 h-40 rounded-xl overflow-hidden bg-gray-100">
                    <Image
                      src={imgSrc}
                      alt={item.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-medium">{item.name}</h3>
                    <p className="text-[#757575]">{item.price} ₽</p>

                    <div className="flex items-center gap-3 mt-4">
                      <button
                        onClick={() => decrease(item.id)}
                        className="w-8 h-8 rounded-full border text-lg"
                      >
                        −
                      </button>

                      <span className="w-6 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increase(item.id)}
                        className="w-8 h-8 rounded-full border text-lg"
                      >
                        +
                      </button>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-4 text-sm text-[#757575] hover:text-red-500"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Итог */}
          <div className="border rounded-2xl p-6 h-fit">
            <h2 className="text-xl font-medium mb-4">Итого</h2>

            <div className="flex justify-between text-lg mb-6">
              <span>Сумма</span>
              <span>{totalPrice()} ₽</span>
            </div>

            <Link
              href="/checkout"
              className="block w-full rounded-xl bg-[#01A9B4] py-3 text-center text-lg text-white hover:opacity-90"
            >
              Оформить заказ
            </Link>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
