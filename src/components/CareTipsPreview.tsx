import Link from 'next/link';
import { Droplets, Scissors, Thermometer } from 'lucide-react';

const previewTips = [
  {
    icon: Droplets,
    title: 'Полив',
    text: 'Меняйте воду каждый день и подрезайте стебли под углом 45°.',
  },
  {
    icon: Scissors,
    title: 'Подрезка',
    text: 'Подрезайте стебли на 1-2 см каждые 2 дня острым ножом.',
  },
  {
    icon: Thermometer,
    title: 'Температура',
    text: 'Храните букет при 18-22°C, вдали от батарей и сквозняков.',
  },
];

export default function CareTipsPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="font-federo text-3xl sm:text-4xl text-dark-blue text-center mb-3">
        СОВЕТЫ ПО УХОДУ
      </h2>
      <p className="text-dark-gray text-center mb-10 max-w-xl mx-auto">
        Простые правила, чтобы ваш букет радовал как можно дольше
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {previewTips.map((tip) => (
          <div
            key={tip.title}
            className="bg-[#F7F8FA] rounded-2xl p-6 text-center"
          >
            <div className="w-12 h-12 bg-[#01A9B4]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <tip.icon className="w-6 h-6 text-[#01A9B4]" />
            </div>
            <h3 className="font-federo text-lg text-dark-blue mb-2">
              {tip.title}
            </h3>
            <p className="text-dark-gray text-sm leading-relaxed">{tip.text}</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/care"
          className="inline-block px-8 py-3 bg-[#01A9B4] text-white rounded-xl font-medium hover:bg-[#019BA5] transition"
        >
          Все советы по уходу
        </Link>
      </div>
    </section>
  );
}
