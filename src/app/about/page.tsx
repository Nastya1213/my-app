import Header from '@/components/Header/Header';
import Footer from '@/components/Footer';
import { Youtube } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="font-federo text-4xl sm:text-5xl text-dark-blue mb-6">
              О нас
            </h1>
            <p className="text-dark-gray text-lg leading-relaxed max-w-2xl mx-auto">
              Мы — цветочная мастерская, которая создаёт букеты с любовью и
              вниманием к каждой детали. Наша миссия — дарить радость и красоту
              каждый день.
            </p>
          </div>
        </section>

        {/* Наши ценности */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="font-federo text-3xl text-dark-blue text-center mb-12">
              Наши ценности
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#F7F8FA] rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <span className="text-[#01A9B4] text-2xl">&#x2740;</span>
                </div>
                <h3 className="font-federo text-xl text-dark-blue mb-3">
                  Свежесть
                </h3>
                <p className="text-dark-gray leading-relaxed">
                  Мы работаем только со свежими цветами, которые поступают к нам
                  напрямую от проверенных поставщиков.
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <span className="text-[#01A9B4] text-2xl">&#x2665;</span>
                </div>
                <h3 className="font-federo text-xl text-dark-blue mb-3">
                  Забота
                </h3>
                <p className="text-dark-gray leading-relaxed">
                  Каждый букет собирается вручную нашими флористами с особым
                  вниманием к пожеланиям клиента.
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <span className="text-[#01A9B4] text-2xl">&#x2726;</span>
                </div>
                <h3 className="font-federo text-xl text-dark-blue mb-3">
                  Качество
                </h3>
                <p className="text-dark-gray leading-relaxed">
                  Мы гарантируем высокое качество каждого букета и предлагаем
                  только лучшие сорта цветов.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Соцсети */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="font-federo text-3xl text-dark-blue mb-4">
              Мы в социальных сетях
            </h2>
            <p className="text-dark-gray mb-10">
              Следите за новинками, акциями и вдохновляющими букетами
            </p>
            <div className="flex justify-center gap-6 flex-wrap">
              {/* Telegram */}
              <a
                href="https://t.me/bulvar_cvetov"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#F7F8FA] hover:bg-[#01A9B4]/10 transition rounded-2xl px-6 py-4 min-w-[160px]"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#01A9B4]" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 14.239l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.645.347z"/>
                </svg>
                <span className="font-federo text-dark-blue">Telegram</span>
              </a>

              {/* ВКонтакте */}
              <a
                href="https://vk.com/bulvar_cvetov"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#F7F8FA] hover:bg-[#01A9B4]/10 transition rounded-2xl px-6 py-4 min-w-[160px]"
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#01A9B4]" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.258 13.987c.385.378.792.74 1.14 1.155.153.185.298.374.408.585.155.297.014.625-.255.643l-1.676-.002c-.433.036-.779-.138-1.067-.434-.23-.234-.443-.485-.666-.726a1.015 1.015 0 0 0-.195-.17.43.43 0 0 0-.672.197 2.8 2.8 0 0 0-.09.602c-.017.378-.132.476-.511.494-.802.036-1.564-.09-2.27-.49-.625-.353-1.108-.862-1.533-1.435-.828-1.12-1.457-2.361-2.027-3.635-.13-.294-.036-.452.285-.458.547-.01 1.094-.009 1.641-.001.221.003.367.13.452.34.3.75.664 1.465 1.12 2.129.122.175.247.35.42.476.19.14.335.097.425-.118a3.4 3.4 0 0 0 .155-.7c.057-.537.063-1.074-.02-1.609-.05-.322-.238-.531-.559-.594a.918.918 0 0 1-.165-.044c.207-.307.404-.497.79-.525h1.894c.303.06.37.198.41.503l.002 2.148c-.004.118.059.47.27.548.169.059.28-.08.383-.188.456-.485.78-1.059 1.073-1.65.128-.26.238-.527.345-.795.08-.198.206-.295.427-.292l1.824.003c.054 0 .108.001.16.01.313.054.399.198.304.503-.157.497-.457.916-.756 1.33-.319.44-.659.864-.975 1.306-.292.404-.268.608.084.963z"/>
                </svg>
                <span className="font-federo text-dark-blue">ВКонтакте</span>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com/@bulvar_cvetov"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#F7F8FA] hover:bg-[#01A9B4]/10 transition rounded-2xl px-6 py-4 min-w-[160px]"
              >
                <Youtube className="w-7 h-7 text-[#01A9B4]" />
                <span className="font-federo text-dark-blue">YouTube</span>
              </a>
            </div>
          </div>
        </section>

        {/* О компании */}
        <section className="bg-[#F7F8FA] py-16">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-federo text-3xl text-dark-blue mb-6">
                  Наша история
                </h2>
                <p className="text-dark-gray leading-relaxed mb-4">
                  Наша мастерская была основана с простой идеей — сделать
                  красивые цветы доступными для каждого. Мы начали с маленького
                  магазина и выросли в полноценную флористическую студию.
                </p>
                <p className="text-dark-gray leading-relaxed">
                  Сегодня мы создаём уникальные букеты для любого события —
                  от повседневных подарков до свадебного оформления. Наша команда
                  опытных флористов воплотит любую вашу идею.
                </p>
              </div>
              <div className="bg-gray-200 rounded-2xl aspect-square flex items-center justify-center">
                <span className="text-gray-400 text-sm">Фото мастерской</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
