import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import {
  Heart,
  Leaf,
  MessageCircle,
  Sparkles,
  Sprout,
  Star,
  Youtube,
} from 'lucide-react';
import Link from 'next/link';

const values = [
  {
    icon: <Leaf />,
    title: 'Свежесть',
    text: 'Работаем с проверенными поставщиками и выбираем цветы, которые хорошо держат форму и настроение.',
  },
  {
    icon: <Heart />,
    title: 'Забота',
    text: 'Собираем букеты вручную и внимательно относимся к пожеланиям: цвет, повод, открытка, доставка.',
  },
  {
    icon: <Star />,
    title: 'Качество',
    text: 'Следим за деталями: сочетанием оттенков, упаковкой, стойкостью и аккуратной передачей заказа.',
  },
];

const stats = [
  { value: '10+', label: 'лет во флористике' },
  { value: '2-3 ч', label: 'стандартная доставка' },
  { value: '09-00', label: 'каждый день на связи' },
];

const socialLinks = [
  {
    label: 'Telegram',
    href: 'https://t.me/bulvar_cvetov',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 14.239l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.645.347z" />
      </svg>
    ),
  },
  {
    label: 'ВКонтакте',
    href: 'https://vk.com/bulvar_cvetov',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.258 13.987c.385.378.792.74 1.14 1.155.153.185.298.374.408.585.155.297.014.625-.255.643l-1.676-.002c-.433.036-.779-.138-1.067-.434-.23-.234-.443-.485-.666-.726a1.015 1.015 0 0 0-.195-.17.43.43 0 0 0-.672.197 2.8 2.8 0 0 0-.09.602c-.017.378-.132.476-.511.494-.802.036-1.564-.09-2.27-.49-.625-.353-1.108-.862-1.533-1.435-.828-1.12-1.457-2.361-2.027-3.635-.13-.294-.036-.452.285-.458.547-.01 1.094-.009 1.641-.001.221.003.367.13.452.34.3.75.664 1.465 1.12 2.129.122.175.247.35.42.476.19.14.335.097.425-.118a3.4 3.4 0 0 0 .155-.7c.057-.537.063-1.074-.02-1.609-.05-.322-.238-.531-.559-.594a.918.918 0 0 1-.165-.044c.207-.307.404-.497.79-.525h1.894c.303.06.37.198.41.503l.002 2.148c-.004.118.059.47.27.548.169.059.28-.08.383-.188.456-.485.78-1.059 1.073-1.65.128-.26.238-.527.345-.795.08-.198.206-.295.427-.292l1.824.003c.054 0 .108.001.16.01.313.054.399.198.304.503-.157.497-.457.916-.756 1.33-.319.44-.659.864-.975 1.306-.292.404-.268.608.084.963z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@bulvar_cvetov',
    icon: <Youtube className="h-5 w-5" />,
  },
];

export default function AboutPage() {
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
                  О мастерской
                </p>
                <h1 className="mt-5 max-w-3xl font-federo text-4xl leading-tight md:text-5xl">
                  Цветы, которые помогают сказать важное красиво.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/78">
                  Bulvar Cvetov — цветочная мастерская в Новосибирске. Мы
                  создаём букеты для признаний, праздников, благодарности и
                  просто хорошего дня.
                </p>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-[#d8eff1]">
                  <Sprout className="h-5 w-5" />
                  <span className="font-federo text-sm uppercase tracking-[0.18em]">
                    Наш подход
                  </span>
                </div>
                <p className="mt-4 font-federo text-3xl">Внимание к деталям</p>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  От первого сообщения до момента, когда букет оказывается в
                  руках получателя.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-[28px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_18px_60px_rgba(1,169,180,0.06)] backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f8f8] text-[#01A9B4]">
                  {value.icon}
                </div>
                <h2 className="mt-5 font-federo text-2xl text-[#303337]">
                  {value.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  {value.text}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
            <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
              <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                Наша история
              </p>
              <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                От маленького магазина к цветочной студии
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-[#667178]">
                <p>
                  Мы начинали с простой идеи: сделать красивые цветы доступными
                  и понятными. Без лишней суеты, но с хорошим вкусом и честным
                  вниманием к человеку, для которого собирается букет.
                </p>
                <p>
                  Сегодня мы создаём композиции для повседневных подарков,
                  свиданий, семейных праздников и больших событий. Каждый заказ
                  для нас не поток, а маленькая история, в которой цветы должны
                  попасть точно в настроение.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[24px] bg-[#f4f8f8] p-5"
                  >
                    <p className="font-federo text-3xl text-[#01A9B4]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm leading-5 text-[#667178]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#d8eff1]">
                <Sparkles />
              </div>
              <h2 className="mt-5 font-federo text-3xl">
                Флористика без шаблонности
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/72">
                Мы не стремимся делать одинаковые букеты. Даже если композиция
                собрана по карточке товара, флорист смотрит на свежесть, форму и
                характер цветов именно в этот день.
              </p>
              <div className="mt-8 rounded-[24px] border border-white/15 bg-white/10 p-5">
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#d8eff1]">
                  Что важно
                </p>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  Цвет, баланс, аккуратная упаковка, понятная коммуникация и
                  бережная доставка.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Команда
                </p>
                <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                  Флористы, которые собирают ваши букеты
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#667178]">
                  За каждой композицией стоит команда: кто-то подбирает форму и
                  оттенки, кто-то бережно упаковывает букет, а кто-то следит,
                  чтобы заказ приехал вовремя и выглядел безупречно.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="flex aspect-[4/5] min-h-[340px] items-end rounded-[28px] border border-dashed border-[#b9d6da] bg-[#f4f8f8] p-5">
                  <div>
                    <p className="font-federo text-2xl text-[#303337]">
                      Наша команда
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#667178]">
                      Люди, которые каждый день превращают цветы в личные
                      истории.
                    </p>
                  </div>
                </div>

                <div className="grid gap-4">
                  <div className="flex min-h-[160px] items-end rounded-[24px] border border-dashed border-[#b9d6da] bg-[#f4f8f8] p-5">
                    <div>
                      <p className="font-federo text-xl text-[#303337]">
                        За стойкой флориста
                      </p>
                      <p className="mt-1 text-sm text-[#667178]">
                        Цвет, фактура и форма собираются в один букет.
                      </p>
                    </div>
                  </div>
                  <div className="flex min-h-[160px] items-end rounded-[24px] border border-dashed border-[#b9d6da] bg-[#f4f8f8] p-5">
                    <div>
                      <p className="font-federo text-xl text-[#303337]">
                        Детали мастерской
                      </p>
                      <p className="mt-1 text-sm text-[#667178]">
                        Ленты, упаковка и свежие цветы ждут своего повода.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Мы рядом
                </p>
                <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                  Следите за новыми букетами и сезонными подборками
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#667178]">
                  В соцсетях показываем свежие композиции, акции и идеи для
                  подарков.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center gap-2 rounded-full border border-[#d6e1e3] bg-white px-5 text-sm text-[#667178] transition hover:border-[#51A8B1] hover:text-[#01A9B4]"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-[32px] border border-[#dbe4e6] bg-[#f4f8f8] p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#01A9B4]">
                  <MessageCircle />
                </div>
                <h2 className="mt-5 font-federo text-3xl text-[#303337]">
                  Нужен букет под конкретный повод?
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  Расскажите, для кого букет и какое настроение хочется
                  передать. Мы поможем с выбором.
                </p>
              </div>
              <Link
                href="/contacts"
                className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Связаться
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
