import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import YandexMap from '@/components/YandexMap';
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';

const contactCards = [
  {
    icon: <MapPin />,
    label: 'Адрес',
    value: 'г. Новосибирск, пр. Дзержинского, 2/2',
    href: 'https://yandex.ru/maps/?text=Новосибирск, пр. Дзержинского, 2/2',
  },
  {
    icon: <Phone />,
    label: 'Телефон',
    value: '+7 (999) 123-45-67',
    href: 'tel:+79991234567',
  },
  {
    icon: <Mail />,
    label: 'Email',
    value: 'info@bulvar-cvetov.ru',
    href: 'mailto:info@bulvar-cvetov.ru',
  },
  {
    icon: <Clock />,
    label: 'Режим работы',
    value: 'Ежедневно: 09:00 - 00:00',
  },
];

const socialLinks = [
  { label: 'Telegram', href: 'https://t.me/bulvar_cvetov' },
  { label: 'ВКонтакте', href: 'https://vk.com/bulvar_cvetov' },
  { label: 'YouTube', href: 'https://youtube.com/@bulvar_cvetov' },
];

const inputClass =
  'h-14 w-full rounded-full border border-[#d2dbde] bg-[#fbfcfc] px-6 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white';

export default function ContactsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9f9_42%,#ffffff_100%)]">
        <div className="pointer-events-none absolute left-0 top-16 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-24 right-0 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16">
          <section className="relative overflow-hidden rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8 lg:p-10">
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-white/15" />
            <div className="absolute bottom-8 right-20 h-28 w-28 rounded-full bg-white/10 blur-sm" />

            <div className="relative grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#d8eff1]">
                  Bulvar Cvetov
                </p>
                <h1 className="mt-5 max-w-3xl font-federo text-4xl leading-tight md:text-5xl">
                  Свяжитесь с нами, чтобы заказать букет или уточнить детали
                  доставки.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/78">
                  Поможем выбрать композицию, согласуем время и подскажем,
                  какой букет лучше подойдёт к случаю.
                </p>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-[#d8eff1]">
                  <MessageCircle className="h-5 w-5" />
                  <span className="font-federo text-sm uppercase tracking-[0.18em]">
                    Быстрая связь
                  </span>
                </div>
                <a
                  href="tel:+79991234567"
                  className="mt-4 block font-federo text-3xl transition hover:text-[#d8eff1]"
                >
                  +7 (999) 123-45-67
                </a>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  Отвечаем каждый день с 09:00 до 00:00.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => {
              const content = (
                <div className="h-full rounded-[28px] border border-[#dbe4e6] bg-white/90 p-5 shadow-[0_18px_60px_rgba(1,169,180,0.06)] backdrop-blur-sm transition hover:border-[#51A8B1] hover:bg-[#f8fcfc]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f4f8f8] text-[#01A9B4]">
                    {card.icon}
                  </div>
                  <p className="mt-5 text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    {card.label}
                  </p>
                  <p className="mt-2 font-federo text-xl leading-7 text-[#303337]">
                    {card.value}
                  </p>
                </div>
              );

              return card.href ? (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    card.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  {content}
                </a>
              ) : (
                <div key={card.label}>{content}</div>
              );
            })}
          </section>

          <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_430px] lg:items-start">
            <div className="overflow-hidden rounded-[32px] border border-[#dbe4e6] bg-white shadow-[0_24px_80px_rgba(1,169,180,0.07)]">
              <div className="h-[420px]">
                <YandexMap />
              </div>
              <div className="grid gap-5 border-t border-[#eef3f4] p-6 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <p className="font-federo text-2xl text-[#303337]">
                    Цветочный бульвар
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#667178]">
                    Приезжайте за готовым заказом или посмотрите букеты вживую
                    перед оформлением.
                  </p>
                </div>
                <a
                  href="https://yandex.ru/maps/?text=Новосибирск, пр. Дзержинского, 2/2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#51A8B1] px-6 font-federo text-base uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                >
                  <Navigation className="h-4 w-4" />
                  Маршрут
                </a>
              </div>
            </div>

            <aside className="space-y-5">
              <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
                <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                  Напишите нам
                </p>
                <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                  Обратная связь
                </h2>

                <form className="mt-7 space-y-5">
                  <div className="space-y-2">
                    <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                      Имя
                    </label>
                    <input
                      type="text"
                      placeholder="Ваше имя"
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      placeholder="+7"
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                      Сообщение
                    </label>
                    <textarea
                      placeholder="Расскажите, чем помочь"
                      className="min-h-[130px] w-full resize-none rounded-[24px] border border-[#d2dbde] bg-[#fbfcfc] px-6 py-4 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white"
                    />
                  </div>

                  <button
                    type="button"
                    className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#51A8B1] font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                    Отправить
                  </button>
                </form>
              </div>

              <div className="rounded-[28px] border border-[#dbe4e6] bg-[#f4f8f8] p-5">
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#01A9B4]">
                  Соцсети
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#d6e1e3] bg-white px-4 py-2 text-sm text-[#667178] transition hover:border-[#51A8B1] hover:text-[#01A9B4]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
