// src/app/not-found.tsx
import Link from 'next/link';


export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <h1 className="text-[80px] font-bold text-gray-800">404</h1>
      <h2 className="text-2xl font-semibold text-gray-600 mb-4">Страница не найдена</h2>
      <p className="text-gray-500 max-w-md mb-8">
        Кажется, вы попали не туда. Но не переживайте — у нас всё цветёт!
      </p>
      <Link href="/" className="bg-[#51A8B1] text-white font-federo text-[20.6px] py-4 px-6 rounded-full">
        Вернуться на главную
      </Link>
    </div>
  );
}