import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

const promotions = [
  {
    id: 1,
    title: 'Скидка 10% на первый заказ',
    description:
      'Зарегистрируйтесь на сайте и получите скидку 10% на ваш первый букет. Промокод будет отправлен на указанный email.',
    badge: '-10%',
    color: 'bg-[#01A9B4]',
  },
  {
    id: 2,
    title: 'Бесплатная доставка от 3 000 ₽',
    description:
      'При заказе на сумму от 3 000 рублей доставка по Новосибирску — бесплатно. Без промокодов и ограничений.',
    badge: 'FREE',
    color: 'bg-[#51A8B1]',
  },
  {
    id: 3,
    title: 'Букет недели',
    description:
      'Каждую неделю мы выбираем один букет и предлагаем его по специальной цене. Следите за обновлениями в каталоге!',
    badge: 'HIT',
    color: 'bg-[#0B254B]',
  },
  {
    id: 4,
    title: 'Подписка на цветы',
    description:
      'Оформите подписку и получайте свежие букеты каждую неделю или месяц со скидкой до 20%. Идеально для офиса или дома.',
    badge: '-20%',
    color: 'bg-[#01A9B4]',
  },
];

export default function PromotionsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue mb-6">
              Акции
            </h1>
            <p className="text-dark-gray text-lg leading-relaxed max-w-2xl mx-auto">
              Специальные предложения и скидки для наших клиентов.
              Не упустите возможность порадовать близких по выгодной цене!
            </p>
          </div>
        </section>

        {/* Список акций */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {promotions.map((promo) => (
                <div
                  key={promo.id}
                  className="bg-[#F7F8FA] rounded-2xl p-8 relative overflow-hidden"
                >
                  <span
                    className={`inline-block ${promo.color} text-white text-sm font-semibold px-3 py-1 rounded-lg mb-4`}
                  >
                    {promo.badge}
                  </span>
                  <h3 className="font-federo text-xl text-dark-blue mb-3">
                    {promo.title}
                  </h3>
                  <p className="text-dark-gray leading-relaxed">
                    {promo.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 text-center">
              <p className="text-dark-gray mb-6">
                Хотите быть в курсе всех акций? Загляните в наш каталог!
              </p>
              <Link
                href="/catalog"
                className="inline-block px-8 py-3 bg-[#01A9B4] text-white rounded-xl font-medium hover:bg-[#019BA5] transition"
              >
                Перейти в каталог
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
