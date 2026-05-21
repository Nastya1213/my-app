// src/app/page.tsx
import Footer from '../components/Footer';
import Header from '../components/Header/Header';
import ProductSection from '../components/ProductSection';
import { getCategories, getProducts } from '@/lib/directus';
import {
  ArrowRight,
  CalendarDays,
  Gift,
  Leaf,
  MapPin,
  PackageCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type Product = {
  id: number;
  name: string;
  price: number;
  image?: string | null;
  created_at?: string | null;
};

type Category = {
  id: number;
  name: string;
};

const promoCards = [
  {
    title: 'Первый заказ',
    value: '-10%',
    text: 'Промокод после регистрации',
    color: 'bg-[#51A8B1]',
    surface: 'bg-[#eefafa]',
    textColor: 'text-[#087985]',
  },
  {
    title: 'Доставка',
    value: '0 ₽',
    text: 'От 3 000 ₽ по Новосибирску',
    color: 'bg-[#7C8B6F]',
    surface: 'bg-[#f2f6ee]',
    textColor: 'text-[#617052]',
  },
  {
    title: 'Букет недели',
    value: 'HIT',
    text: 'Специальная цена на подборку',
    color: 'bg-[#C0848C]',
    surface: 'bg-[#fff1f3]',
    textColor: 'text-[#a35f68]',
  },
];

const serviceCards = [
  {
    icon: <Truck />,
    title: 'Доставка до 00:00',
    text: 'Выберите дату и время при оформлении заказа.',
  },
  {
    icon: <PackageCheck />,
    title: 'Бережная упаковка',
    text: 'Фиксируем букет, чтобы он приехал аккуратным.',
  },
  {
    icon: <Leaf />,
    title: 'Свежие цветы',
    text: 'Собираем композиции из актуальной поставки.',
  },
];

function mapProduct(product: Product) {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image ? { id: product.image } : null,
  };
}

export default async function Home() {
  const [products, categories] = (await Promise.all([
    getProducts(),
    getCategories(),
  ])) as [Product[], Category[]];

  const bouquets = products.slice(0, 10).map(mapProduct);
  const newestBouquets = [...products]
    .sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)))
    .slice(0, 10)
    .map(mapProduct);
  const visibleCategories = categories.slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9f9_42%,#ffffff_100%)]">
        <div className="pointer-events-none absolute left-0 top-24 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-40 right-0 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

        <section className="relative mx-auto grid max-w-7xl gap-8 px-6 py-12 md:py-16 lg:grid-cols-[1fr_0.92fr] lg:items-stretch">
          <div className="relative overflow-hidden rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8 lg:p-10">
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-white/15" />
            <div className="absolute bottom-8 right-20 h-28 w-28 rounded-full bg-white/10 blur-sm" />

            <div className="relative flex min-h-[520px] flex-col justify-between">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#d8eff1]">
                  Цветочный бульвар
                </p>
                <h1 className="mt-6 max-w-3xl font-federo text-5xl leading-[1.02] md:text-6xl">
                  Букеты для моментов, которые хочется запомнить.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-white/78">
                  Собираем свежие композиции, доставляем по Новосибирску и
                  помогаем подобрать цветы под настроение, повод и человека.
                </p>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/catalog"
                  className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                >
                  В каталог
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/delivery"
                  className="flex h-14 items-center justify-center rounded-full border border-white/20 px-8 font-federo text-lg uppercase tracking-[0.08em] text-white/90 transition hover:bg-white/10"
                >
                  Доставка
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="relative min-h-[360px] overflow-hidden rounded-[32px] shadow-[0_24px_80px_rgba(1,169,180,0.10)]">
              <Image
                src="/hero_img.png"
                alt="Букет цветов"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-white/75">
                  Сегодня
                </p>
                <h2 className="mt-2 font-federo text-3xl text-white">
                  Доставка с 09:00 до 00:00
                </h2>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {promoCards.map((promo) => (
                <Link
                  key={promo.title}
                  href="/promotions"
                  className={`${promo.surface} rounded-[28px] border border-white/80 p-5 shadow-[0_18px_60px_rgba(48,51,55,0.08)] transition hover:-translate-y-1`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${promo.color} font-federo text-sm text-white`}
                  >
                    {promo.value}
                  </div>
                  <p className={`mt-5 font-federo text-lg ${promo.textColor}`}>
                    {promo.title}
                  </p>
                  <p className="mt-2 text-sm leading-5 text-[#667178]">
                    {promo.text}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-5 md:grid-cols-3">
            {serviceCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[28px] border border-[#dbe4e6] bg-white/90 p-5 shadow-[0_18px_60px_rgba(1,169,180,0.06)] backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f8f8] text-[#01A9B4]">
                  {card.icon}
                </div>
                <h2 className="mt-5 font-federo text-2xl text-[#303337]">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {visibleCategories.length > 0 && (
          <section className="relative mx-auto max-w-7xl px-6 py-16">
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Подборки
                </p>
                <h2 className="mt-2 font-federo text-4xl text-[#303337]">
                  Выберите настроение букета
                </h2>
              </div>
              <Link
                href="/catalog"
                className="font-federo text-sm uppercase tracking-[0.12em] text-[#01A9B4] transition hover:text-[#0b8e97]"
              >
                Все категории
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
              {visibleCategories.map((category, index) => {
                const accents = [
                  'bg-[#eefafa] text-[#087985]',
                  'bg-[#fff1f3] text-[#a35f68]',
                  'bg-[#f2f6ee] text-[#617052]',
                  'bg-[#f4f1ff] text-[#6e5ca7]',
                  'bg-[#f7f3ed] text-[#8a6b45]',
                  'bg-[#eef3fb] text-[#526f9d]',
                ];

                return (
                  <Link
                    key={category.id}
                    href={`/catalog?category=${category.id}`}
                    className={`min-h-[150px] rounded-[28px] p-5 shadow-[0_18px_60px_rgba(48,51,55,0.06)] transition hover:-translate-y-1 ${accents[index % accents.length]}`}
                  >
                    <Sparkles className="h-5 w-5" />
                    <p className="mt-8 font-federo text-xl leading-tight">
                      {category.name}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {bouquets.length > 0 && (
          <ProductSection title="БУКЕТЫ НЕДЕЛИ" products={bouquets} />
        )}

        <section className="relative mx-auto max-w-7xl px-6 py-6">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#d8eff1]">
                <CalendarDays />
              </div>
              <h2 className="mt-5 font-federo text-3xl">
                Нужен букет к конкретному времени?
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/72">
                На checkout можно выбрать дату, время, способ получения и
                получателя. Мы подготовим заказ к выбранному интервалу.
              </p>
              <Link
                href="/delivery"
                className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Подробнее
              </Link>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm">
                <Gift className="h-8 w-8 text-[#C0848C]" />
                <h3 className="mt-5 font-federo text-2xl text-[#303337]">
                  Подарочные поводы
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  День рождения, свидание, благодарность, извинение или просто
                  «я рядом».
                </p>
              </div>
              <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm">
                <MapPin className="h-8 w-8 text-[#7C8B6F]" />
                <h3 className="mt-5 font-federo text-2xl text-[#303337]">
                  Самовывоз
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  Заберите букет в магазине на пр. Дзержинского, 2/2, если
                  удобнее заехать лично.
                </p>
              </div>
            </div>
          </div>
        </section>

        {newestBouquets.length > 0 && (
          <ProductSection
            title="СВЕЖИЕ ПОСТУПЛЕНИЯ"
            products={newestBouquets}
          />
        )}

        <section className="relative mx-auto max-w-7xl px-6 pb-16">
          <div className="rounded-[32px] border border-[#dbe4e6] bg-[#f4f8f8] p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Уход за букетом
                </p>
                <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                  Несколько простых действий, и букет будет радовать дольше
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#667178]">
                  Подрезайте стебли, меняйте воду и держите цветы вдали от
                  батарей и прямого солнца.
                </p>
              </div>
              <Link
                href="/care"
                className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Советы по уходу
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
