// src/app/checkout/page.tsx
'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';

type DeliveryType = 'pickup' | 'delivery';
type RecipientType = 'self' | 'other';

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const { items, totalPrice, clear } = useCartStore();

  const [deliveryType, setDeliveryType] = useState<DeliveryType>('pickup');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [comment, setComment] = useState('');

  const [recipientType, setRecipientType] = useState<RecipientType>('self');
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (status === 'loading') return null;

  // ❌ НЕ АВТОРИЗОВАН
  if (!session) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center space-y-6">
        <h1 className="text-3xl font-semibold text-[#01A9B4]">
          Оформление заказа
        </h1>
        <p className="text-gray-600">
          Чтобы оформить заказ, необходимо войти в аккаунт
        </p>
        <div className="flex justify-center gap-4 pt-6">
          <Link
            href="/login"
            className="px-6 py-3 rounded-xl bg-[#01A9B4] text-white font-medium"
          >
            Войти
          </Link>
          <Link
            href="/register"
            className="px-6 py-3 rounded-xl border border-[#01A9B4] text-[#01A9B4] font-medium"
          >
            Регистрация
          </Link>
        </div>
      </div>
    );
  }

  // ❌ ПУСТАЯ КОРЗИНА
  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-24 px-4 text-center">
        <h2 className="text-2xl font-medium">Корзина пуста</h2>
      </div>
    );
  }

  const isDisabled =
    !date ||
    !time ||
    !buyerPhone ||
    (deliveryType === 'delivery' && !address) ||
    (recipientType === 'other' && (!recipientName || !recipientPhone));

  const submitOrder = async () => {
    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deliveryType,
          address,
          date,
          time,
          recipientType,
          recipientName,
          recipientPhone,
          buyerPhone,
          comment,
          totalPrice: totalPrice(),
          items,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Ошибка при создании заказа');
      }

      clear();
      window.location.href = '/order-success';
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 space-y-10">
      <h1 className="text-3xl font-semibold text-[#01A9B4]">Оформление заказа</h1>

      {error && (
        <div className="p-3 bg-red-100 text-red-700 rounded">{error}</div>
      )}

      {/* Способ получения */}
      <section className="space-y-4">
        <h2 className="text-xl font-medium">Способ получения</h2>
        <label className="flex items-center gap-3">
          <input
            type="radio"
            checked={deliveryType === 'pickup'}
            onChange={() => setDeliveryType('pickup')}
            className="accent-[#01A9B4]"
          />
          Самовывоз
        </label>
        <label className="flex items-center gap-3">
          <input
            type="radio"
            checked={deliveryType === 'delivery'}
            onChange={() => setDeliveryType('delivery')}
            className="accent-[#01A9B4]"
          />
          Доставка
        </label>
      </section>

      {/* Адрес */}
      {deliveryType === 'delivery' && (
        <section className="space-y-3">
          <label className="font-medium">Адрес доставки</label>
          <textarea
            className="w-full border rounded-xl px-4 py-3 min-h-[100px]"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </section>
      )}

      {/* Дата и время */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="date"
          className="border rounded-xl px-4 py-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="time"
          className="border rounded-xl px-4 py-3"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </section>

      {/* Получатель */}
      <section className="space-y-3">
        <h2 className="text-xl font-medium">Получатель</h2>
        <label className="flex items-center gap-3">
          <input
            type="radio"
            checked={recipientType === 'self'}
            onChange={() => setRecipientType('self')}
            className="accent-[#01A9B4]"
          />
          Я получатель
        </label>
        <label className="flex items-center gap-3">
          <input
            type="radio"
            checked={recipientType === 'other'}
            onChange={() => setRecipientType('other')}
            className="accent-[#01A9B4]"
          />
          Другой человек
        </label>

        {/* Телефон покупателя */}
        {recipientType === 'self' && (
          <input
            placeholder="Ваш телефон"
            className="w-full border rounded-xl px-4 py-3"
            value={buyerPhone}
            onChange={(e) => setBuyerPhone(e.target.value)}
          />
        )}

        {/* Имя и телефон получателя */}
        {recipientType === 'other' && (
          <>
            <input
              placeholder="Имя получателя"
              className="w-full border rounded-xl px-4 py-3"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
            />
            <input
              placeholder="Телефон получателя"
              className="w-full border rounded-xl px-4 py-3"
              value={recipientPhone}
              onChange={(e) => setRecipientPhone(e.target.value)}
            />
          </>
        )}
      </section>

      {/* Комментарий */}
      <section>
        <textarea
          placeholder="Комментарий к заказу"
          className="w-full border rounded-xl px-4 py-3 min-h-[80px]"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </section>

      {/* Итог */}
      <section className="border-t pt-6 space-y-3">
        <div className="flex justify-between text-lg">
          <span>Товары</span>
          <span>{totalPrice()} ₽</span>
        </div>
        <div className="flex justify-between text-xl font-semibold">
          <span>Итого</span>
          <span>{totalPrice()} ₽</span>
        </div>
      </section>

      <button
        onClick={submitOrder}
        disabled={isDisabled || isSubmitting}
        className="w-full py-4 rounded-xl bg-[#01A9B4] text-white text-lg disabled:opacity-50"
      >
        {isSubmitting ? 'Оформление...' : 'Подтвердить заказ'}
      </button>
    </div>
  );
}
