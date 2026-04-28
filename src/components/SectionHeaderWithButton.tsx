// src/components/SectionHeaderWithButton.tsx
import { ChevronRight } from 'lucide-react';

interface SectionHeaderWithButtonProps {
  title: string;
}

export default function SectionHeaderWithButton({ title }: SectionHeaderWithButtonProps) {
  return (
    <div className="relative flex items-center gap-4 mb-8 px-6">
      {/* Заголовок */}
      <h2 className="font-federo text-4xl font-normal leading-[48px] text-black">
        {title}
      </h2>

      {/* Кнопка-стрелка в круге */}
      <button className="w-[54px] h-[48px] bg-[#01A9B4] rounded-full flex items-center justify-center hover:bg-[#008a90] transition-colors ">
        <ChevronRight className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}