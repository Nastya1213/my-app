import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';
import { Droplets, Sun, Thermometer, Scissors, Flower2, Sprout } from 'lucide-react';

const tips = [
  {
    icon: Droplets,
    title: 'Правильный полив',
    description:
      'Меняйте воду в вазе каждый день. Используйте чистую воду комнатной температуры. Перед тем как поставить букет, подрежьте стебли под углом 45 градусов — так цветы лучше впитывают воду.',
  },
  {
    icon: Scissors,
    title: 'Подрезка стеблей',
    description:
      'Подрезайте стебли на 1-2 см каждые 2 дня. Используйте острый нож или секатор — ножницы сдавливают стебель и ухудшают впитывание воды. Срезайте под углом для увеличения площади впитывания.',
  },
  {
    icon: Thermometer,
    title: 'Температурный режим',
    description:
      'Храните букет при температуре 18-22°C. Избегайте резких перепадов температуры, сквозняков и близости к батареям отопления. На ночь можно переставить цветы в прохладное место.',
  },
  {
    icon: Sun,
    title: 'Освещение',
    description:
      'Не ставьте букет под прямые солнечные лучи — они ускоряют увядание. Лучше выбрать место с рассеянным светом. Также избегайте близости к фруктам — они выделяют этилен, который вреден для цветов.',
  },
  {
    icon: Flower2,
    title: 'Уход за разными цветами',
    description:
      'Розы любят прохладу и частую подрезку. Тюльпаны продолжают расти в вазе — учитывайте это при составлении композиции. Хризантемы неприхотливы и стоят дольше всех — до 3 недель.',
  },
  {
    icon: Sprout,
    title: 'Подкормка цветов',
    description:
      'Добавляйте в воду специальную подкормку для срезанных цветов (идёт в комплекте с букетом). Народное средство — чайная ложка сахара и несколько капель лимонного сока на литр воды.',
  },
];

const seasonalTips = [
  {
    season: 'Весна',
    flowers: 'Тюльпаны, нарциссы, гиацинты, ирисы',
    tip: 'Весенние цветы любят прохладу. Ставьте их подальше от источников тепла и меняйте воду ежедневно.',
  },
  {
    season: 'Лето',
    flowers: 'Пионы, подсолнухи, лилии, герберы',
    tip: 'В жару добавляйте в воду кубики льда. Опрыскивайте лепестки из пульверизатора утром и вечером.',
  },
  {
    season: 'Осень',
    flowers: 'Хризантемы, астры, георгины, розы',
    tip: 'Осенние букеты стоят дольше благодаря прохладному воздуху. Убирайте увядшие листья, чтобы вода оставалась чистой.',
  },
  {
    season: 'Зима',
    flowers: 'Розы, гвоздики, альстромерии, эустома',
    tip: 'Не ставьте букет сразу в тёплое помещение — дайте ему адаптироваться 15-20 минут в прохладном месте.',
  },
];

export default function CarePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue mb-6">
              Советы по уходу за цветами
            </h1>
            <p className="text-dark-gray text-lg leading-relaxed max-w-2xl mx-auto">
              Хотите, чтобы букет радовал вас как можно дольше? Следуйте нашим
              простым рекомендациям по уходу за срезанными цветами.
            </p>
          </div>
        </section>

        {/* Основные советы */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-federo text-3xl text-dark-blue text-center mb-12">
              Основные правила
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tips.map((tip) => (
                <div
                  key={tip.title}
                  className="bg-[#F7F8FA] rounded-2xl p-7 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-xl flex items-center justify-center mb-4">
                    <tip.icon className="w-6 h-6 text-[#01A9B4]" />
                  </div>
                  <h3 className="font-federo text-lg text-dark-blue mb-3">
                    {tip.title}
                  </h3>
                  <p className="text-dark-gray text-sm leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Сезонные советы */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-federo text-3xl text-dark-blue text-center mb-12">
              Сезонные рекомендации
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {seasonalTips.map((item) => (
                <div key={item.season} className="bg-white rounded-2xl p-6">
                  <h3 className="font-federo text-xl text-[#01A9B4] mb-2">
                    {item.season}
                  </h3>
                  <p className="text-dark-blue text-sm font-medium mb-3">
                    {item.flowers}
                  </p>
                  <p className="text-dark-gray text-sm leading-relaxed">
                    {item.tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Лайфхаки */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-federo text-3xl text-dark-blue text-center mb-10">
              Лайфхаки от наших флористов
            </h2>
            <div className="space-y-4">
              {[
                'Добавьте в воду таблетку аспирина — это продлит жизнь букета на 2-3 дня.',
                'Удаляйте все листья, которые оказываются ниже уровня воды, чтобы предотвратить гниение.',
                'Не ставьте цветы рядом с фруктами — этилен ускоряет увядание.',
                'Используйте вазу подходящего размера — стебли не должны быть слишком сжаты.',
                'Если розы начали увядать, опустите стебли в горячую воду на 30 секунд, затем в холодную.',
              ].map((hack, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-[#F7F8FA] rounded-xl p-5"
                >
                  <span className="w-8 h-8 bg-[#01A9B4] text-white rounded-full flex items-center justify-center text-sm font-semibold shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-dark-gray leading-relaxed">{hack}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
