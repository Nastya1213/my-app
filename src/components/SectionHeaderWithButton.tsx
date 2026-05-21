// src/components/SectionHeaderWithButton.tsx
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface SectionHeaderWithButtonProps {
  title: string;
}

export default function SectionHeaderWithButton({ title }: SectionHeaderWithButtonProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 px-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
          Подборка
        </p>
        <h2 className="mt-2 font-federo text-4xl font-normal leading-tight text-[#303337]">
          {title}
        </h2>
      </div>

      <Link
        href="/catalog"
        className="flex h-12 w-fit items-center gap-2 rounded-full border border-[#dbe4e6] bg-white px-5 font-federo text-sm uppercase tracking-[0.1em] text-[#01A9B4] transition hover:border-[#51A8B1] hover:bg-[#f4fbfb]"
      >
        В каталог
        <ChevronRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
