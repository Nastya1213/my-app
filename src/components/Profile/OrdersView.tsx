'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';

export default function OrdersView({ orders }: { orders: any[] }) {
  const [openOrderId, setOpenOrderId] = useState<number | null>(null);

  return (
    <div className="font-federo space-y-6">
      <Link
        href="/profile"
        className="flex items-center gap-2 text-[#01A9B4] hover:underline"
      >
        <ArrowLeft size={18} />
        Назад в профиль
      </Link>

      <h1 className="text-2xl">Мои заказы</h1>

      {orders.length === 0 && (
        <p className="text-gray-500">У вас пока нет заказов</p>
      )}

      <div className="space-y-4">
        {orders.map((order) => {
          const isOpen = openOrderId === order.id;

          return (
            <div
              key={order.id}
              className="border rounded-2xl p-5 transition"
            >
              {/* Шапка заказа */}
              <button
                onClick={() =>
                  setOpenOrderId(isOpen ? null : order.id)
                }
                className="w-full flex justify-between items-center text-left"
              >
                <div>
                  <p className="text-lg">Заказ №{order.id}</p>
                  <p className="text-sm text-gray-500">
                    {order.delivery_type === 'pickup'
                      ? 'Самовывоз'
                      : 'Доставка'}
                  </p>
                  {order.created_at && (
                    <p className="text-sm text-gray-400">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-lg font-semibold">
                      {order.total_price} ₽
                    </p>
                    <p className="text-sm text-gray-500">
                      {order.status}
                    </p>
                  </div>

                  {isOpen ? <ChevronUp /> : <ChevronDown />}
                </div>
              </button>

              {/* Товары */}
              {isOpen && order.items.length > 0 && (
                <div className="mt-6 space-y-4 border-t pt-4">
                  {order.items.map((item: any) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4"
                    >
                      <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-gray-100">
                        <Image
                          src={item.image || '/fallback-bouquet.png'}
                          alt={item.name}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <p className="text-lg">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.price} ₽ × {item.quantity}
                        </p>
                      </div>

                      <div className="font-semibold">
                        {item.price * item.quantity} ₽
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
