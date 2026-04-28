import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import YandexMap from '@/components/YandexMap';

export default function ContactsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue text-center mb-12">
              Контакты
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Контактная информация */}
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[#01A9B4]" />
                  </div>
                  <div>
                    <h3 className="font-federo text-lg text-dark-blue mb-1">
                      Адрес
                    </h3>
                    <p className="text-dark-gray">
                      г. Новосибирск, пр. Дзержинского, 2/2
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-[#01A9B4]" />
                  </div>
                  <div>
                    <h3 className="font-federo text-lg text-dark-blue mb-1">
                      Телефон
                    </h3>
                    <a
                      href="tel:+79991234567"
                      className="text-dark-gray hover:text-[#01A9B4] transition"
                    >
                      +7 (999) 123-45-67
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-[#01A9B4]" />
                  </div>
                  <div>
                    <h3 className="font-federo text-lg text-dark-blue mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:info@bulvar-cvetov.ru"
                      className="text-dark-gray hover:text-[#01A9B4] transition"
                    >
                      info@bulvar-cvetov.ru
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-[#01A9B4]" />
                  </div>
                  <div>
                    <h3 className="font-federo text-lg text-dark-blue mb-1">
                      Время работы
                    </h3>
                    <p className="text-dark-gray">Ежедневно: 09:00 — 21:00</p>
                  </div>
                </div>
              </div>

              {/* Соцсети */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-xl flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#01A9B4]" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 14.239l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.645.347z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-federo text-lg text-dark-blue mb-2">Мы в соцсетях</h3>
                <div className="flex gap-4">
                  <a href="https://t.me/bulvar_cvetov" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-dark-gray hover:text-[#01A9B4] transition text-sm">
                    Telegram
                  </a>
                  <a href="https://vk.com/bulvar_cvetov" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-dark-gray hover:text-[#01A9B4] transition text-sm">
                    ВКонтакте
                  </a>
                  <a href="https://youtube.com/@bulvar_cvetov" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-dark-gray hover:text-[#01A9B4] transition text-sm">
                    YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* Форма обратной связи */}
              <div className="bg-[#F7F8FA] rounded-2xl p-8">
                <h2 className="font-federo text-2xl text-dark-blue mb-6">
                  Напишите нам
                </h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-dark-gray mb-1.5">
                      Имя
                    </label>
                    <input
                      type="text"
                      placeholder="Ваше имя"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-gray mb-1.5">
                      Телефон
                    </label>
                    <input
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-dark-gray mb-1.5">
                      Сообщение
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Ваше сообщение..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#01A9B4] text-white rounded-xl font-medium hover:bg-[#019BA5] transition"
                  >
                    Отправить
                  </button>
                </form>
              </div>
            </div>

            {/* Яндекс Карта */}
            <div className="mt-12 rounded-2xl overflow-hidden h-[400px]">
              <YandexMap />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
