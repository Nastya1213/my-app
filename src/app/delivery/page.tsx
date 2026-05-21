import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import {
  Clock,
  CreditCard,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import Link from 'next/link';

const deliveryFeatures = [
  {
    icon: <Truck />,
    title: 'Курьерская доставка',
    text: 'Привезём букет по указанному адресу и заранее согласуем удобное время.',
  },
  {
    icon: <PackageCheck />,
    title: 'Бережная упаковка',
    text: 'Каждый букет фиксируем и защищаем, чтобы он приехал свежим и аккуратным.',
  },
  {
    icon: <MapPin />,
    title: 'Самовывоз',
    text: 'Можно забрать заказ в магазине на пр. Дзержинского, 2/2.',
  },
  {
    icon: <CreditCard />,
    title: 'Удобная оплата',
    text: 'Оплата наличными, картой или онлайн при оформлении заказа.',
  },
];

const deliveryTerms = [
  {
    label: 'Стоимость',
    title: 'Бесплатно от 3 000 ₽',
    text: 'Если заказ меньше 3 000 ₽, доставка по городу стоит 300 ₽.',
  },
  {
    label: 'Время',
    title: '09:00 - 00:00',
    text: 'Работаем каждый день. Точное время выбирается при оформлении заказа.',
  },
  {
    label: 'Скорость',
    title: 'От 2 часов',
    text: 'Стандартная доставка занимает 2-3 часа после подтверждения заказа.',
  },
];

export default function DeliveryPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9f9_42%,#ffffff_100%)]">
        <div className="pointer-events-none absolute left-0 top-16 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-20 right-0 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
          <section className="relative overflow-hidden rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8 lg:p-10">
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-white/15" />
            <div className="absolute bottom-8 right-20 h-28 w-28 rounded-full bg-white/10 blur-sm" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#d8eff1]">
                  Доставка цветов
                </p>
                <h1 className="mt-5 max-w-3xl font-federo text-4xl leading-tight md:text-5xl">
                  Доставим букет бережно, вовремя и в нужное настроение.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/78">
                  Работаем по Новосибирску каждый день: собираем, упаковываем и
                  передаём цветы так, чтобы подарок выглядел свежо с первой
                  секунды.
                </p>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-[#d8eff1]">
                  <Clock className="h-5 w-5" />
                  <span className="font-federo text-sm uppercase tracking-[0.18em]">
                    Сегодня
                  </span>
                </div>
                <p className="mt-4 font-federo text-3xl">09:00 - 00:00</p>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  Выберите интервал на checkout, а мы подтвердим детали.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {deliveryFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[28px] border border-[#dbe4e6] bg-white/90 p-5 shadow-[0_18px_60px_rgba(1,169,180,0.06)] backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f8f8] text-[#01A9B4]">
                  {feature.icon}
                </div>
                <h2 className="mt-5 font-federo text-xl text-[#303337]">
                  {feature.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  {feature.text}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
              <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                Как это работает
              </p>
              <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                От заказа до вручения
              </h2>

              <div className="mt-8 space-y-5">
                {[
                  'Вы выбираете букет и указываете адрес, дату и время.',
                  'Флорист собирает композицию и бережно упаковывает её.',
                  'Курьер доставляет букет или мы готовим заказ к самовывозу.',
                ].map((step, index) => (
                  <div key={step} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#51A8B1] font-federo text-white">
                      {index + 1}
                    </div>
                    <p className="pt-2 text-sm leading-6 text-[#667178]">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8">
              <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#d8eff1]">
                Условия
              </p>
              <h2 className="mt-2 font-federo text-3xl">Доставка по городу</h2>

              <div className="mt-8 grid gap-4">
                {deliveryTerms.map((term) => (
                  <div
                    key={term.label}
                    className="rounded-[24px] border border-white/15 bg-white/10 p-5"
                  >
                    <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#d8eff1]">
                      {term.label}
                    </p>
                    <p className="mt-2 font-federo text-2xl">{term.title}</p>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      {term.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f8f8] text-[#01A9B4]">
                  <ShieldCheck />
                </div>
                <h2 className="mt-5 font-federo text-3xl text-[#303337]">
                  Если нужно срочно
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#667178]">
                  Срочную доставку в течение часа согласуем индивидуально: всё
                  зависит от состава букета, адреса и загруженности курьеров.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/catalog"
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                >
                  <Sparkles className="h-4 w-4" />
                  Выбрать букет
                </Link>
                <Link
                  href="/contacts"
                  className="flex h-14 items-center justify-center rounded-full border border-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-[#01A9B4] transition hover:bg-[#f4f8f8]"
                >
                  Связаться
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
