import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';
import { Briefcase, MapPin, Clock } from 'lucide-react';

const vacancies = [
  {
    id: 1,
    title: 'Флорист',
    type: 'Полная занятость',
    location: 'Новосибирск',
    description:
      'Ищем опытного флориста, умеющего работать с разными стилями составления букетов. Приветствуется знание европейской и японской техники.',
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
      'Нужен коммуникабельный менеджер для консультирования клиентов онлайн и офлайн, оформления заказов и работы с CRM.',
    requirements: [
      'Грамотная устная и письменная речь',
      'Опыт работы с клиентами от 6 месяцев',
      'Уверенный пользователь ПК',
      'Стрессоустойчивость',
    ],
  },
  {
    id: 3,
    title: 'Курьер',
    type: 'Гибкий график',
    location: 'Новосибирск',
    description:
      'Ищем ответственного курьера для доставки цветов и букетов по городу. Наличие личного автомобиля приветствуется.',
    requirements: [
      'Ответственность и пунктуальность',
      'Знание города',
      'Водительские права категории B (желательно)',
      'Бережное обращение с хрупкими заказами',
    ],
  },
];

export default function VacanciesPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue mb-6">
              Вакансии
            </h1>
            <p className="text-dark-gray text-lg leading-relaxed max-w-2xl mx-auto">
              Мы всегда рады талантливым людям, которые разделяют нашу любовь к
              цветам. Присоединяйтесь к нашей команде!
            </p>
          </div>
        </section>

        {/* Список вакансий */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 space-y-6">
            {vacancies.map((vacancy) => (
              <div
                key={vacancy.id}
                className="bg-[#F7F8FA] rounded-2xl p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <h2 className="font-federo text-2xl text-dark-blue">
                    {vacancy.title}
                  </h2>
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <span className="flex items-center gap-1.5 text-sm text-dark-gray bg-white rounded-full px-3 py-1.5">
                      <Clock className="w-4 h-4 text-[#01A9B4]" />
                      {vacancy.type}
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-dark-gray bg-white rounded-full px-3 py-1.5">
                      <MapPin className="w-4 h-4 text-[#01A9B4]" />
                      {vacancy.location}
                    </span>
                  </div>
                </div>

                <p className="text-dark-gray leading-relaxed mb-5">
                  {vacancy.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {vacancy.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-dark-gray text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#01A9B4] shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>

                <a
                  href="mailto:info@bulvar-cvetov.ru"
                  className="inline-block px-6 py-3 bg-[#01A9B4] text-white rounded-full text-sm hover:opacity-90 transition"
                >
                  Откликнуться
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <div className="w-16 h-16 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-5">
              <Briefcase className="w-8 h-8 text-[#01A9B4]" />
            </div>
            <h2 className="font-federo text-2xl text-dark-blue mb-4">
              Не нашли подходящую вакансию?
            </h2>
            <p className="text-dark-gray leading-relaxed mb-6">
              Отправьте нам своё резюме — мы рассмотрим его и свяжемся с вами,
              когда появится подходящая позиция.
            </p>
            <a
              href="mailto:info@bulvar-cvetov.ru"
              className="inline-block px-8 py-3 bg-[#01A9B4] text-white rounded-full hover:opacity-90 transition"
            >
              Отправить резюме
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
