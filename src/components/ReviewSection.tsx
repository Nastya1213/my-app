// src/components/ReviewSection.tsx
import ReviewCard from './ReviewCard';
import { ChevronRight, MessageCircle } from 'lucide-react';

const reviews = [
  {
    id: 1,
    text: "Очень уютный магазинчик с большим выбором цветов и растений...",
    image: "/review1.jpg",
  },
  // ...
];

export default function ReviewSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 bg-gray-50">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-normal text-black flex items-center gap-3">
          <MessageCircle className="w-10 h-10 text-primary" />
          ВАШИ ОТЗЫВЫ
        </h2>
        <button className="w-12 h-12 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors group">
          <ChevronRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <ReviewCard key={r.id} {...r} />
        ))}
      </div>
    </section>
  );
}