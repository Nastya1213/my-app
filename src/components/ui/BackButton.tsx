// src/components/ui/BackButton.tsx
'use client';

import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-2 text-[#01A9B4] font-federo text-lg hover:opacity-70 transition"
    >
      ← Назад
    </button>
  );
}
