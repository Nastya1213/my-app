// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer
      className="bg-[#787F87] text-white relative"
      style={{ fontFamily: 'Federo', height: '460px' }}
    >
      {/* Верхняя разделительная линия */}
      <div 
        className="absolute left-0 right-0"
        style={{ top: '54.19px', borderTop: '1.5px solid #FFFFFF' }}
      ></div>

      {/* Основной контент */}
      <div className="max-w-[1440px] mx-auto px-0 h-full">
        <div className="flex items-start pt-[70px] pl-[165px] pr-[165px] h-full">
          {/* Левая часть: логотип + описание + адрес */}
          <div className="flex flex-col gap-6 w-[315px]">
            {/* Логотип */}
            <div 
              className="w-[315px] h-[109px]"
              style={{
                backgroundImage: "url('/logo-footer.svg')",
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'left',
              }}
            ></div>

            {/* Описание */}
            <p className="text-[16px] leading-[23px] tracking-[-0.5px] text-white w-[250px]">
              Расцветай с нами — ваш путь к красоте и гармонии.
            </p>

            {/* Адрес */}
            <p className="text-[16px] leading-[23px] tracking-[-0.5px] text-white w-[256px]">
              г. Новосибирск, пр. Дзержинского, 2/2
            </p>

            {/* Соцсети */}
            <div className="flex gap-4 mt-2">
              <a href="https://t.me/bulvar_cvetov" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="text-white hover:text-[#51A8B1] transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.289c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 14.239l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.645.347z"/>
                </svg>
              </a>
              <a href="https://vk.com/bulvar_cvetov" target="_blank" rel="noopener noreferrer" aria-label="ВКонтакте" className="text-white hover:text-[#51A8B1] transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.258 13.987c.385.378.792.74 1.14 1.155.153.185.298.374.408.585.155.297.014.625-.255.643l-1.676-.002c-.433.036-.779-.138-1.067-.434-.23-.234-.443-.485-.666-.726a1.015 1.015 0 0 0-.195-.17.43.43 0 0 0-.672.197 2.8 2.8 0 0 0-.09.602c-.017.378-.132.476-.511.494-.802.036-1.564-.09-2.27-.49-.625-.353-1.108-.862-1.533-1.435-.828-1.12-1.457-2.361-2.027-3.635-.13-.294-.036-.452.285-.458.547-.01 1.094-.009 1.641-.001.221.003.367.13.452.34.3.75.664 1.465 1.12 2.129.122.175.247.35.42.476.19.14.335.097.425-.118a3.4 3.4 0 0 0 .155-.7c.057-.537.063-1.074-.02-1.609-.05-.322-.238-.531-.559-.594a.918.918 0 0 1-.165-.044c.207-.307.404-.497.79-.525h1.894c.303.06.37.198.41.503l.002 2.148c-.004.118.059.47.27.548.169.059.28-.08.383-.188.456-.485.78-1.059 1.073-1.65.128-.26.238-.527.345-.795.08-.198.206-.295.427-.292l1.824.003c.054 0 .108.001.16.01.313.054.399.198.304.503-.157.497-.457.916-.756 1.33-.319.44-.659.864-.975 1.306-.292.404-.268.608.084.963z"/>
                </svg>
              </a>
              <a href="https://youtube.com/@bulvar_cvetov" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-white hover:text-[#51A8B1] transition">
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
                  <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Правая часть: три колонки с большим расстоянием */}
          <div className="flex gap-[120px] ml-[80px] mt-[23.62px]">
            {/* Колонка 1 */}
            <div>
              <h3 className="text-[#51A8B1] text-[16px] leading-[29px] mb-[44px]">О нас</h3>
              <ul className="space-y-[20px]">
                <li><Link href="/about" className="text-[#E1E1E1] hover:text-white transition">О компании</Link></li>
                <li><Link href="/team" className="text-[#E1E1E1] hover:text-white transition">Команда</Link></li>
                <li><Link href="/vacancies" className="text-[#E1E1E1] hover:text-white transition">Вакансии</Link></li>
              </ul>
            </div>

            {/* Колонка 2 */}
            <div>
              <h3 className="text-[#51A8B1] text-[16px] leading-[29px] mb-[37px]">Покупателям</h3>
              <ul className="space-y-[20px]">
                <li><Link href="/delivery" className="text-[#E1E1E1] hover:text-white transition">Доставка</Link></li>
                <li><Link href="/payment" className="text-[#E1E1E1] hover:text-white transition">Оплата</Link></li>
              </ul>
            </div>

            {/* Колонка 3 */}
            <div>
              <h3 className="text-[#51A8B1] text-[16px] leading-[29px] mb-[44px]">Контакты</h3>
              <ul className="space-y-[20px]">
                <li><Link href="/contacts" className="text-[#E1E1E1] hover:text-white transition">Обратная связь</Link></li>
                <li><Link href="/faq" className="text-[#E1E1E1] hover:text-white transition">Вопросы</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}