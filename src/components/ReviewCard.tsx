// src/components/ReviewCard.tsx
import Image from 'next/image';
import { Quote } from 'lucide-react';

interface Review {
  id: number;
  text: string;
  image: string;
}

export default function ReviewCard({ text, image }: Review) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <Quote className="w-8 h-8 text-primary/30 mt-1 flex-shrink-0" />
        <div>
          <p className="text-lg text-gray-800 leading-relaxed italic">"{text}"</p>
        </div>
      </div>
      <div className="mt-6">
        <Image
          src={image}
          alt="Отзыв"
          width={365}
          height={425}
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>
    </div>
  );
}