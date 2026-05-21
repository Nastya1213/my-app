import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import { Gift, PackageCheck, Sparkles, Truck } from 'lucide-react';
import Link from 'next/link';

const promotions = [
  {
    id: 1,
    title: 'Скидка 10% на первый заказ',
    description:
      'Зарегистрируйтесь на сайте и получите промокод на первый букет. Хороший повод начать с любимых цветов.',
    badge: '-10%',
    eyebrow: 'Первый заказ',
    icon: <Gift />,
    accent: 'bg-[#51A8B1]',
    surface: 'bg-[#eefafa]',
    border: 'border-[#b9dfe3]',
    text: 'text-[#087985]',
  },
  {
    id: 2,
    title: 'Бесплатная доставка от 3 000 ₽',
    description:
      'При заказе от 3 000 рублей доставка по Новосибирску бесплатная. Скидка применяется автоматически.',
    badge: 'FREE',
    eyebrow: 'Доставка',
    icon: <Truck />,
    accent: 'bg-[#7C8B6F]',
    surface: 'bg-[#f2f6ee]',
    border: 'border-[#cfdcc6]',
    text: 'text-[#617052]',
  },
  {
    id: 3,
    title: 'Букет недели',
    description:
      'Каждую неделю выбираем композицию по специальной цене. Следите за обновлениями в каталоге.',
    badge: 'HIT',
    eyebrow: 'Выбор флориста',
    icon: <Sparkles />,
    accent: 'bg-[#C0848C]',
    surface: 'bg-[#fff1f3]',
    border: 'border-[#edc9ce]',
    text: 'text-[#a35f68]',
  },
  {
    id: 4,
    title: 'Подписка на цветы',
    description:
      'Свежие букеты каждую неделю или месяц со скидкой до 20%. Подходит для дома, офиса и регулярных подарков.',
    badge: '-20%',
    eyebrow: 'Регулярно',
    icon: <PackageCheck />,
    accent: 'bg-[#8A7CC2]',
    surface: 'bg-[#f4f1ff]',
    border: 'border-[#d5ccef]',
    text: 'text-[#6e5ca7]',
  },
];

export default function PromotionsPage() {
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
                  Акции и предложения
                </p>
                <h1 className="mt-5 max-w-3xl font-federo text-4xl leading-tight md:text-5xl">
                  Больше поводов дарить цветы красиво и выгодно.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/78">
                  Скидки, бесплатная доставка и сезонные предложения для
                  букетов, которые хочется подарить прямо сейчас.
                </p>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-[#d8eff1]">
                  <Gift className="h-5 w-5" />
                  <span className="font-federo text-sm uppercase tracking-[0.18em]">
                    Для новых клиентов
                  </span>
                </div>
                <p className="mt-4 font-federo text-4xl">-10%</p>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  На первый заказ после регистрации.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-2">
            {promotions.map((promo) => (
              <article
                key={promo.id}
                className={`relative overflow-hidden rounded-[32px] border ${promo.border} ${promo.surface} p-6 shadow-[0_24px_80px_rgba(48,51,55,0.08)] md:p-8`}
              >
                <div
                  className={`absolute right-6 top-6 flex h-20 w-20 items-center justify-center rounded-full ${promo.accent} font-federo text-2xl text-white shadow-[0_18px_46px_rgba(48,51,55,0.18)]`}
                >
                  {promo.badge}
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-white ${promo.text}`}
                >
                  {promo.icon}
                </div>
                <p
                  className={`mt-6 font-federo text-sm uppercase tracking-[0.22em] ${promo.text}`}
                >
                  {promo.eyebrow}
                </p>
                <h2 className="mt-3 max-w-[78%] font-federo text-3xl leading-tight text-[#303337]">
                  {promo.title}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#667178]">
                  {promo.description}
                </p>
              </article>
            ))}
          </section>

          <section className="mt-8 rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Каталог
                </p>
                <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                  Выберите букет, а подходящая акция найдётся сама
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#667178]">
                  Добавьте композицию в корзину и переходите к оформлению:
                  скидки и условия доставки удобно проверить перед заказом.
                </p>
              </div>
              <Link
                href="/catalog"
                className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Перейти в каталог
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
