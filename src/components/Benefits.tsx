import { Truck, Flower2, ShieldCheck, Clock } from 'lucide-react';

const benefits = [
  {
    icon: Flower2,
    title: 'Свежие цветы',
    description: 'Только свежие цветы от проверенных поставщиков. Гарантируем свежесть каждого букета.',
  },
  {
    icon: Truck,
    title: 'Быстрая доставка',
    description: 'Доставка по Новосибирску от 1 часа. Бесплатно при заказе от 3 000 ₽.',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантия качества',
    description: 'Если букет не понравится — заменим или вернём деньги. Без лишних вопросов.',
  },
  {
    icon: Clock,
    title: 'Работаем ежедневно',
    description: 'Принимаем заказы каждый день с 09:00 до 21:00. Доставим точно в срок.',
  },
];

export default function Benefits() {
  return (
    <section className="bg-[#F7F8FA] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-federo text-3xl sm:text-4xl text-dark-blue text-center mb-10">
          ПОЧЕМУ ВЫБИРАЮТ НАС
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="bg-white rounded-2xl p-6 text-center">
              <div className="w-14 h-14 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <b.icon className="w-7 h-7 text-[#01A9B4]" />
              </div>
              <h3 className="font-federo text-lg text-dark-blue mb-2">
                {b.title}
              </h3>
              <p className="text-dark-gray text-sm leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
