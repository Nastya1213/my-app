// components/Hero.tsx
import PrimaryButton from './ui/PrimaryButton';
export default function Hero() {
  return (
    <section className="relative overflow-hidden py-10">

      {/* Основной баннер — одна картинка */}
      <div className="max-w-7xl mx-auto px-6">
        <img
          src="/hero-offer-10.png" // ← меняйте имя файла при смене акции
          alt="Специальное предложение: скидка 10% на первый заказ"
          className="w-full h-auto rounded-[16px]"
        />
      </div>
      <div className='flex justify-center mt-6'>
        <PrimaryButton href="/catalog">ПЕРЕЙТИ В КАТАЛОГ</PrimaryButton>
      </div>
      
    </section>
  );
}