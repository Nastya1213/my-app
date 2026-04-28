// src/components/FAQ.tsx
import { ChevronRight, HelpCircle } from 'lucide-react';
import FAQItem from './FAQItem';

export default function FAQ() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Заголовок + кнопка */}
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-federo text-black flex items-center gap-3">
          ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ
        </h2>
        <button
          className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors group"
          aria-label="Ещё вопросы"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Список вопросов */}
      <div className="space-y-6">
        <FAQItem question="Как оформить заказ?">
          Выберите букет, нажмите «В корзину», перейдите в корзину и оформите заказ.
          Мы свяжемся с вами для подтверждения.
        </FAQItem>

        <FAQItem question="Сколько времени занимает доставка?">
          Доставка по Новосибирску — от 1 часа. Точное время зависит от района и загруженности.
        </FAQItem>

        <FAQItem question="Можно ли заказать букет на определённое время?">
          Да! При оформлении укажите желаемое время — мы доставим точно в срок.
        </FAQItem>
      </div>
    </section>
  );
}