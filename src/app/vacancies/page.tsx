import Footer from '@/components/Footer';
import Header from '@/components/Header/Header';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';

const vacancies = [
  {
    id: 1,
    title: 'Флорист',
    type: 'Полная занятость',
    location: 'Новосибирск',
    description:
      'Ищем флориста, который чувствует цвет, форму и любит собирать букеты с характером.',
    requirements: [
      'Опыт работы от 1 года',
      'Знание видов и сезонности цветов',
      'Аккуратность и внимание к деталям',
      'Умение работать в команде',
    ],
  },
  {
    id: 2,
    title: 'Менеджер по работе с клиентами',
    type: 'Полная занятость',
    location: 'Новосибирск',
    description:
      'Нужен внимательный менеджер для консультаций, оформления заказов и общения с клиентами.',
    requirements: [
      'Грамотная устная и письменная речь',
      'Опыт работы с клиентами от 6 месяцев',
      'Уверенный пользователь ПК',
      'Спокойствие в насыщенные дни',
    ],
  },
  {
    id: 3,
    title: 'Курьер',
    type: 'Гибкий график',
    location: 'Новосибирск',
    description:
      'Ищем ответственного курьера для бережной доставки букетов по городу.',
    requirements: [
      'Ответственность и пунктуальность',
      'Знание города',
      'Водительские права категории B желательно',
      'Бережное обращение с хрупкими заказами',
    ],
  },
];

const perks = [
  'Живая творческая среда',
  'Понятные процессы и поддержка команды',
  'Скидки на букеты и материалы',
  'Работа с красивым продуктом каждый день',
];

export default function VacanciesPage() {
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
                  Вакансии
                </p>
                <h1 className="mt-5 max-w-3xl font-federo text-4xl leading-tight md:text-5xl">
                  Присоединяйтесь к команде, которая каждый день работает с
                  красотой.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-7 text-white/78">
                  Нам близки аккуратность, спокойная коммуникация и любовь к
                  цветам. Если это про вас, будем рады познакомиться.
                </p>
              </div>

              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-[#d8eff1]">
                  <HeartHandshake className="h-5 w-5" />
                  <span className="font-federo text-sm uppercase tracking-[0.18em]">
                    Отклик
                  </span>
                </div>
                <p className="mt-4 font-federo text-3xl">info@bulvar-cvetov.ru</p>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  Напишите пару слов о себе и приложите резюме или портфолио.
                </p>
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-3">
            {vacancies.map((vacancy) => (
              <article
                key={vacancy.id}
                className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#51A8B1] text-white">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col gap-2 text-xs uppercase tracking-[0.12em] text-[#667178]">
                    <span className="flex items-center gap-2 rounded-full bg-white px-3 py-2">
                      <Clock className="h-4 w-4 text-[#01A9B4]" />
                      {vacancy.type}
                    </span>
                    <span className="flex items-center gap-2 rounded-full bg-white px-3 py-2">
                      <MapPin className="h-4 w-4 text-[#01A9B4]" />
                      {vacancy.location}
                    </span>
                  </div>
                </div>

                <p className="mt-7 font-federo text-sm uppercase tracking-[0.22em] text-[#01A9B4]">
                  Открытая позиция
                </p>
                <h2 className="mt-3 font-federo text-3xl leading-tight text-[#303337]">
                  {vacancy.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#667178]">
                  {vacancy.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {vacancy.requirements.map((requirement) => (
                    <li
                      key={requirement}
                      className="flex gap-3 text-sm leading-6 text-[#667178]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#01A9B4]"
                      />
                      {requirement}
                    </li>
                  ))}
                </ul>

                <a
                  href={`mailto:info@bulvar-cvetov.ru?subject=Отклик на вакансию: ${vacancy.title}`}
                  className="mt-7 flex h-12 items-center justify-center gap-2 rounded-full bg-[#51A8B1] px-6 font-federo text-base uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                  Откликнуться
                </a>
              </article>
            ))}
          </section>

          <section className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-[#d8eff1]">
                <Sparkles />
              </div>
              <h2 className="mt-5 font-federo text-3xl">
                Что важно в нашей команде
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/72">
                Мы ценим людей, которые умеют быть внимательными к деталям и к
                клиенту. Цветы — красивый продукт, но за ним всегда стоит
                ответственность.
              </p>
            </div>

            <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
              <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                Условия
              </p>
              <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                Почему у нас комфортно работать
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {perks.map((perk) => (
                  <div
                    key={perk}
                    className="rounded-[24px] bg-[#f4f8f8] px-5 py-4 text-sm leading-6 text-[#667178]"
                  >
                    {perk}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-[32px] border border-[#dbe4e6] bg-[#f4f8f8] p-6 md:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#01A9B4]">
                  <Mail />
                </div>
                <h2 className="mt-5 font-federo text-3xl text-[#303337]">
                  Не нашли подходящую вакансию?
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#667178]">
                  Всё равно напишите нам. Если появится роль, которая подходит
                  вашему опыту, мы вернёмся с предложением.
                </p>
              </div>
              <a
                href="mailto:info@bulvar-cvetov.ru?subject=Резюме в Bulvar Cvetov"
                className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Отправить резюме
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
