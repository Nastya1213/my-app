import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';
import { Truck, Clock, MapPin, CreditCard } from 'lucide-react';

export default function DeliveryPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue mb-6">
              Доставка
            </h1>
            <p className="text-dark-gray text-lg leading-relaxed max-w-2xl mx-auto">
              Доставляем букеты по Новосибирску быстро и бережно. Каждый заказ
              упакован с заботой, чтобы цветы приехали свежими и красивыми.
            </p>
          </div>
        </section>

        {/* Способы доставки */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#F7F8FA] rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-7 h-7 text-[#01A9B4]" />
                </div>
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Курьерская доставка
                </h3>
                <p className="text-dark-gray text-sm leading-relaxed">
                  Доставим букет по указанному адресу в удобное для вас время
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 text-[#01A9B4]" />
                </div>
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Время доставки
                </h3>
                <p className="text-dark-gray text-sm leading-relaxed">
                  Ежедневно с 09:00 до 21:00. Точное время согласуем при
                  оформлении заказа
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-7 h-7 text-[#01A9B4]" />
                </div>
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Самовывоз
                </h3>
                <p className="text-dark-gray text-sm leading-relaxed">
                  Заберите букет самостоятельно из нашего магазина на
                  пр. Дзержинского, 2/2
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-7 h-7 text-[#01A9B4]" />
                </div>
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Оплата
                </h3>
                <p className="text-dark-gray text-sm leading-relaxed">
                  Наличные, банковская карта или онлайн-оплата при оформлении
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Условия доставки */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="font-federo text-3xl text-dark-blue text-center mb-10">
              Условия доставки
            </h2>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Стоимость доставки
                </h3>
                <p className="text-dark-gray leading-relaxed">
                  Бесплатная доставка при заказе от 3 000 &#8381;. При заказе на сумму
                  менее 3 000 &#8381; стоимость доставки составляет 300 &#8381;.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Зона доставки
                </h3>
                <p className="text-dark-gray leading-relaxed">
                  Доставка осуществляется по всему Новосибирску. Доставка за
                  пределы города обсуждается индивидуально — свяжитесь с нами
                  для уточнения.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-federo text-lg text-dark-blue mb-2">
                  Сроки доставки
                </h3>
                <p className="text-dark-gray leading-relaxed">
                  Стандартная доставка — в течение 2-3 часов с момента
                  подтверждения заказа. Возможна срочная доставка в течение
                  1 часа (уточняйте у оператора).
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
