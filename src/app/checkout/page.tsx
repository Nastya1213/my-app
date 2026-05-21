// src/app/checkout/page.tsx
'use client';

import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import { useCartStore } from '@/store/cartStore';
import { CalendarDays, ChevronLeft, ChevronRight, Clock3 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

type DeliveryType = 'pickup' | 'delivery';
type RecipientType = 'self' | 'other';

const inputClass =
  'h-14 w-full rounded-full border border-[#d2dbde] bg-[#fbfcfc] px-6 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white';

const textareaClass =
  'min-h-[110px] w-full resize-none rounded-[24px] border border-[#d2dbde] bg-[#fbfcfc] px-6 py-4 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white';

const dateTimeInputClass =
  'h-16 w-full appearance-none rounded-[24px] border border-[#d2dbde] bg-[#fbfcfc] pb-3 pl-14 pr-5 pt-7 font-federo text-lg text-[#303337] outline-none transition [color-scheme:light] focus:border-[#01A9B4] focus:bg-white focus:shadow-[0_12px_30px_rgba(1,169,180,0.10)]';

const monthNames = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const timeOptions = Array.from({ length: 31 }, (_, index) => {
  const totalMinutes = 9 * 60 + index * 30;
  const hours = String(Math.floor(totalMinutes / 60) % 24).padStart(2, '0');
  const minutes = String(totalMinutes % 60).padStart(2, '0');

  return `${hours}:${minutes}`;
});

function formatDateKey(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function formatDateLabel(value: string) {
  if (!value) return 'Выберите дату';

  const [year, month, day] = value.split('-').map(Number);
  const dateValue = new Date(year, month - 1, day);

  return dateValue.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    weekday: 'short',
  });
}

function buildCalendarDays(monthDate: Date) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
}

export default function CheckoutPage() {
  const { data: session, status } = useSession();
  const { items, totalPrice, clear, totalCount } = useCartStore();

  const [deliveryType, setDeliveryType] = useState<DeliveryType>('pickup');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(() => new Date());
  const [time, setTime] = useState('');
  const [isTimeOpen, setIsTimeOpen] = useState(false);
  const [comment, setComment] = useState('');

  const [recipientType, setRecipientType] = useState<RecipientType>('self');
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const today = formatDateKey(new Date());

  if (status === 'loading') return null;

  if (!session) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f7f7_0%,#ffffff_54%,#f7fbfb_100%)]">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top_left,_rgba(81,168,177,0.16),_transparent_45%),radial-gradient(circle_at_top_right,_rgba(120,127,135,0.12),_transparent_40%)]" />

          <div className="relative mx-auto max-w-3xl px-6 py-20 text-center">
            <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#01A9B4]">
              Оформление
            </p>
            <h1 className="mt-4 font-federo text-4xl text-[#303337] md:text-5xl">
              Войдите, чтобы завершить заказ
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#667178]">
              Так мы сможем привязать заказ к личному кабинету, сохранить
              контакты и показать его статус в профиле.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/login"
                className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Войти
              </Link>
              <Link
                href="/register"
                className="flex h-14 items-center justify-center rounded-full border border-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-[#01A9B4] transition hover:bg-[#f4f8f8]"
              >
                Регистрация
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <main className="mx-auto max-w-xl px-6 py-24 text-center">
          <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#01A9B4]">
            Корзина
          </p>
          <h1 className="mt-4 font-federo text-4xl text-[#303337]">
            Корзина пуста
          </h1>
          <p className="mt-4 text-[#667178]">
            Добавьте букет, и здесь появится оформление заказа.
          </p>
          <Link
            href="/catalog"
            className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
          >
            В каталог
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isDisabled =
    !date ||
    !time ||
    !buyerPhone ||
    (deliveryType === 'delivery' && !address) ||
    (recipientType === 'other' && (!recipientName || !recipientPhone));

  const calendarDays = buildCalendarDays(calendarMonth);
  const selectedDateLabel = formatDateLabel(date);
  const selectedTimeLabel = time || 'Выберите время';

  const changeCalendarMonth = (direction: -1 | 1) => {
    setCalendarMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + direction,
          1
        )
    );
  };

  const selectCalendarDate = (day: number) => {
    const nextDate = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day
    );

    setDate(formatDateKey(nextDate));
    setIsCalendarOpen(false);
  };

  const selectTime = (value: string) => {
    setTime(value);
    setIsTimeOpen(false);
  };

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
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Ошибка при создании заказа'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-visible bg-[linear-gradient(180deg,#ffffff_0%,#f5f9f9_42%,#ffffff_100%)]">
        <div className="pointer-events-none absolute left-0 top-16 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-20 right-0 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="mb-10 max-w-3xl">
            <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#01A9B4]">
              Почти готово
            </p>
            <h1 className="mt-4 font-federo text-4xl leading-tight text-[#303337] md:text-5xl">
              Оформление заказа
            </h1>
            <p className="mt-4 text-base leading-7 text-[#667178]">
              Уточните способ получения, время и контакты. Мы аккуратно соберём
              букет и подготовим заказ к выбранному часу.
            </p>
          </div>

          <div className="relative grid gap-8 overflow-visible lg:grid-cols-[1fr_390px] lg:items-start">
            <div className="relative overflow-visible">
              {error && (
                <div className="rounded-[24px] border border-[#f0c8c8] bg-[#fff6f6] px-5 py-4 text-sm leading-6 text-[#b55252]">
                  {error}
                </div>
              )}

              <section className="relative z-10 overflow-visible rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                      Шаг 1
                    </p>
                    <h2 className="mt-2 font-federo text-2xl text-[#303337]">
                      Способ получения
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#f4f8f8] px-4 py-2 text-sm text-[#667178]">
                    {deliveryType === 'pickup' ? 'Самовывоз' : 'Доставка'}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`rounded-[24px] border p-5 text-left transition ${
                      deliveryType === 'pickup'
                        ? 'border-[#51A8B1] bg-[#f4fbfb] shadow-[0_14px_40px_rgba(1,169,180,0.10)]'
                        : 'border-[#dbe4e6] bg-white hover:border-[#b9d6da]'
                    }`}
                  >
                    <span className="font-federo text-lg text-[#303337]">
                      Заберу самостоятельно
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-[#667178]">
                      Подготовим заказ к выбранному времени в магазине.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`rounded-[24px] border p-5 text-left transition ${
                      deliveryType === 'delivery'
                        ? 'border-[#51A8B1] bg-[#f4fbfb] shadow-[0_14px_40px_rgba(1,169,180,0.10)]'
                        : 'border-[#dbe4e6] bg-white hover:border-[#b9d6da]'
                    }`}
                  >
                    <span className="font-federo text-lg text-[#303337]">
                      Нужна доставка
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-[#667178]">
                      Привезём букет по указанному адресу и времени.
                    </span>
                  </button>
                </div>

                {deliveryType === 'delivery' && (
                  <div className="mt-6 space-y-2">
                    <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                      Адрес доставки
                    </label>
                    <textarea
                      className={textareaClass}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Город, улица, дом, квартира, подъезд"
                    />
                  </div>
                )}
              </section>

              <section className="relative z-[100] mt-6 overflow-visible rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Шаг 2
                </p>
                <h2 className="mt-2 font-federo text-2xl text-[#303337]">
                  Дата и время
                </h2>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="relative">
                    <CalendarDays
                      aria-hidden="true"
                      className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#51A8B1]"
                    />
                    <label className="pointer-events-none absolute left-14 top-3 text-xs uppercase tracking-[0.16em] text-[#787F87]">
                      Дата
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCalendarOpen((isOpen) => !isOpen);
                        setIsTimeOpen(false);
                      }}
                      className={`${dateTimeInputClass} text-left`}
                    >
                      {selectedDateLabel}
                    </button>

                    {isCalendarOpen && (
                      <div className="absolute left-0 top-[calc(100%+12px)] z-[999] w-full min-w-0 rounded-[28px] border border-[#dbe4e6] bg-white p-4 shadow-[0_24px_80px_rgba(48,51,55,0.16)] sm:min-w-[320px]">
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => changeCalendarMonth(-1)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe4e6] text-[#667178] transition hover:border-[#51A8B1] hover:text-[#01A9B4]"
                            aria-label="Предыдущий месяц"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <p className="font-federo text-xl text-[#303337]">
                            {monthNames[calendarMonth.getMonth()]}{' '}
                            {calendarMonth.getFullYear()}
                          </p>
                          <button
                            type="button"
                            onClick={() => changeCalendarMonth(1)}
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe4e6] text-[#667178] transition hover:border-[#51A8B1] hover:text-[#01A9B4]"
                            aria-label="Следующий месяц"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs uppercase tracking-[0.12em] text-[#9aa5aa]">
                          {weekDays.map((weekDay) => (
                            <span key={weekDay} className="py-2">
                              {weekDay}
                            </span>
                          ))}
                        </div>

                        <div className="mt-1 grid grid-cols-7 gap-1">
                          {calendarDays.map((day, index) => {
                            if (!day) {
                              return (
                                <span
                                  key={`empty-${index}`}
                                  className="aspect-square"
                                />
                              );
                            }

                            const dateValue = new Date(
                              calendarMonth.getFullYear(),
                              calendarMonth.getMonth(),
                              day
                            );
                            const dateKey = formatDateKey(dateValue);
                            const isPast = dateKey < today;
                            const isSelected = dateKey === date;
                            const isToday = dateKey === today;

                            return (
                              <button
                                key={dateKey}
                                type="button"
                                onClick={() => selectCalendarDate(day)}
                                disabled={isPast}
                                className={`aspect-square rounded-full text-sm transition ${
                                  isSelected
                                    ? 'bg-[#51A8B1] font-medium text-white shadow-[0_10px_24px_rgba(1,169,180,0.22)]'
                                    : isPast
                                      ? 'cursor-not-allowed text-[#c7cfd2]'
                                      : 'text-[#303337] hover:bg-[#f4f8f8] hover:text-[#01A9B4]'
                                } ${isToday && !isSelected ? 'ring-1 ring-[#51A8B1]/40' : ''}`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <Clock3
                      aria-hidden="true"
                      className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#51A8B1]"
                    />
                    <label className="pointer-events-none absolute left-14 top-3 text-xs uppercase tracking-[0.16em] text-[#787F87]">
                      Время
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsTimeOpen((isOpen) => !isOpen);
                        setIsCalendarOpen(false);
                      }}
                      className={`${dateTimeInputClass} text-left`}
                    >
                      {selectedTimeLabel}
                    </button>

                    {isTimeOpen && (
                      <div className="absolute left-0 top-[calc(100%+12px)] z-[999] w-full rounded-[28px] border border-[#dbe4e6] bg-white p-3 shadow-[0_24px_80px_rgba(48,51,55,0.16)]">
                        <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto pr-1">
                          {timeOptions.map((option) => {
                            const isSelected = option === time;

                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => selectTime(option)}
                                className={`h-11 rounded-full font-federo text-base transition ${
                                  isSelected
                                    ? 'bg-[#51A8B1] text-white shadow-[0_10px_24px_rgba(1,169,180,0.22)]'
                                    : 'bg-[#f4f8f8] text-[#303337] hover:bg-[#e8f4f5] hover:text-[#01A9B4]'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-4 rounded-[20px] bg-[#f4f8f8] px-5 py-3 text-sm leading-6 text-[#667178]">
                  Выберите удобный интервал, а флорист подтвердит детали после
                  оформления.
                </p>
              </section>

              <section className="relative z-0 mt-6 rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Шаг 3
                </p>
                <h2 className="mt-2 font-federo text-2xl text-[#303337]">
                  Контакты
                </h2>

                <div className="mt-6 space-y-2">
                  <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    Ваш телефон
                  </label>
                  <input
                    placeholder="+7"
                    className={inputClass}
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                  />
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setRecipientType('self')}
                    className={`rounded-[24px] border p-5 text-left transition ${
                      recipientType === 'self'
                        ? 'border-[#51A8B1] bg-[#f4fbfb] shadow-[0_14px_40px_rgba(1,169,180,0.10)]'
                        : 'border-[#dbe4e6] bg-white hover:border-[#b9d6da]'
                    }`}
                  >
                    <span className="font-federo text-lg text-[#303337]">
                      Получатель я
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-[#667178]">
                      Используем ваш контакт для связи по заказу.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRecipientType('other')}
                    className={`rounded-[24px] border p-5 text-left transition ${
                      recipientType === 'other'
                        ? 'border-[#51A8B1] bg-[#f4fbfb] shadow-[0_14px_40px_rgba(1,169,180,0.10)]'
                        : 'border-[#dbe4e6] bg-white hover:border-[#b9d6da]'
                    }`}
                  >
                    <span className="font-federo text-lg text-[#303337]">
                      Другой человек
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-[#667178]">
                      Добавьте имя и телефон получателя букета.
                    </span>
                  </button>
                </div>

                {recipientType === 'other' && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                        Имя получателя
                      </label>
                      <input
                        placeholder="Имя"
                        className={inputClass}
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                        Телефон получателя
                      </label>
                      <input
                        placeholder="+7"
                        className={inputClass}
                        value={recipientPhone}
                        onChange={(e) => setRecipientPhone(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </section>

              <section className="relative z-0 mt-6 rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Детали
                </p>
                <h2 className="mt-2 font-federo text-2xl text-[#303337]">
                  Комментарий к заказу
                </h2>
                <textarea
                  placeholder="Цветовая гамма, подпись к открытке, пожелания по доставке"
                  className={`${textareaClass} mt-6`}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </section>
            </div>

            <aside className="rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] lg:sticky lg:top-6">
              <div className="border-b border-white/15 pb-5">
                <p className="font-federo text-sm uppercase tracking-[0.28em] text-[#d8eff1]">
                  Ваш заказ
                </p>
                <h2 className="mt-3 font-federo text-3xl">Итого</h2>
              </div>

              <div className="mt-5 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 font-federo text-sm">
                      {item.quantity}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {item.name}
                      </p>
                      <p className="mt-1 text-sm text-white/60">
                        {item.price} ₽ за шт.
                      </p>
                    </div>
                    <p className="text-sm font-medium">
                      {item.price * item.quantity} ₽
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-5 text-sm">
                <div className="flex justify-between text-white/70">
                  <span>Товары</span>
                  <span>{totalCount()} шт.</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Сумма</span>
                  <span>{totalPrice()} ₽</span>
                </div>
                <div className="flex justify-between pt-3 font-federo text-2xl">
                  <span>К оплате</span>
                  <span>{totalPrice()} ₽</span>
                </div>
              </div>

              <button
                onClick={submitOrder}
                disabled={isDisabled || isSubmitting}
                className="mt-7 flex h-14 w-full items-center justify-center rounded-full bg-[#51A8B1] font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/55"
              >
                {isSubmitting ? 'Оформление...' : 'Подтвердить заказ'}
              </button>

              {isDisabled && (
                <p className="mt-4 text-center text-xs leading-5 text-white/55">
                  Заполните дату, время и обязательные контакты, чтобы
                  подтвердить заказ.
                </p>
              )}
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
