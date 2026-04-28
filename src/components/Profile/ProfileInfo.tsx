'use client';

import { useSession } from 'next-auth/react';
import Image from 'next/image';

export default function ProfileInfo() {
  const { data: session } = useSession();

  if (!session?.user) return null;

  const { name, email } = session.user;

  return (
    <div className="md:col-span-1 flex flex-col items-center text-center gap-4">
      <div className="relative w-40 h-40 rounded-full overflow-hidden bg-gray-200">
        <Image
          src="/avatar-placeholder.png"
          alt={name ?? 'Пользователь'}
          fill
          className="object-cover"
        />
      </div>

      <div className="font-federo">
        <h2 className="text-xl">{name || 'Без имени'}</h2>
        <p className="text-sm text-gray-500">{email}</p>
      </div>

      <button className="mt-4 px-6 h-11 rounded-full border border-[#01A9B4] text-[#01A9B4] hover:bg-[#01A9B4] hover:text-white transition">
        Редактировать профиль
      </button>
    </div>
  );
}
