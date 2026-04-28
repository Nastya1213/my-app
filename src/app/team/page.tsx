import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';

const team = [
  {
    id: 1,
    name: 'Анна Соколова',
    role: 'Главный флорист',
    bio: 'Более 10 лет в флористике. Специализируется на свадебном оформлении и авторских букетах. Обучалась в Амстердаме и Москве.',
  },
  {
    id: 2,
    name: 'Мария Лебедева',
    role: 'Флорист-дизайнер',
    bio: 'Создаёт уникальные композиции в европейском стиле. Победитель городского конкурса флористов 2022 года.',
  },
  {
    id: 3,
    name: 'Екатерина Иванова',
    role: 'Флорист',
    bio: 'Любит работать с полевыми цветами и создавать лёгкие, воздушные букеты. Эксперт по уходу за срезанными цветами.',
  },
  {
    id: 4,
    name: 'Дмитрий Орлов',
    role: 'Менеджер по доставке',
    bio: 'Следит за тем, чтобы каждый букет доехал вовремя и в идеальном виде. Координирует всю логистику мастерской.',
  },
  {
    id: 5,
    name: 'Ольга Смирнова',
    role: 'Менеджер по работе с клиентами',
    bio: 'Помогает подобрать идеальный букет для любого повода. Всегда на связи и знает ответ на любой вопрос.',
  },
  {
    id: 6,
    name: 'Наталья Попова',
    role: 'Администратор',
    bio: 'Держит всё под контролем: от закупки цветов до работы с поставщиками. Сердце нашей мастерской.',
  },
];

const initials = (name: string) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('');

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue mb-6">
              Наша команда
            </h1>
            <p className="text-dark-gray text-lg leading-relaxed max-w-2xl mx-auto">
              Познакомьтесь с людьми, которые каждый день создают красоту и
              дарят радость нашим клиентам.
            </p>
          </div>
        </section>

        {/* Команда */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="bg-[#F7F8FA] rounded-2xl p-8 flex flex-col items-center text-center"
                >
                  {/* Аватар */}
                  <div className="w-24 h-24 rounded-full bg-[#01A9B4]/10 flex items-center justify-center mb-5">
                    <span className="font-federo text-2xl text-[#01A9B4]">
                      {initials(member.name)}
                    </span>
                  </div>

                  <h3 className="font-federo text-xl text-dark-blue mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#01A9B4] mb-4">{member.role}</p>
                  <p className="text-dark-gray text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Присоединяйся */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-2xl mx-auto px-6 text-center">
            <h2 className="font-federo text-2xl text-dark-blue mb-4">
              Хочешь стать частью команды?
            </h2>
            <p className="text-dark-gray leading-relaxed mb-6">
              Мы всегда открыты для творческих и увлечённых людей. Посмотрите
              наши открытые вакансии или отправьте своё резюме.
            </p>
            <a
              href="/vacancies"
              className="inline-block px-8 py-3 bg-[#01A9B4] text-white rounded-full hover:opacity-90 transition"
            >
              Смотреть вакансии
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
