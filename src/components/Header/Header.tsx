'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchBar from './SearchBar';

export default function Header() {
  const pathname = usePathname();

  const menuItems = [
    { label: 'КАТАЛОГ', href: '/catalog' },
    { label: 'АКЦИИ', href: '/promotions' },
    { label: 'О НАС', href: '/about' },
    { label: 'ДОСТАВКА', href: '/delivery' },
    { label: 'КОНТАКТЫ', href: '/contacts' },
  ];

  return (
    <header className="bg-[#787F87] h-[75px] relative">
      <div className="container mx-auto px-6 flex items-center justify-between h-full">
        {/* Логотип */}
        <div className="w-[161.6px] h-[56px]">
          <Link href="/">
            <img src="/logo-footer.svg" alt="Логотип" className="w-full h-full" />
          </Link>
        </div>

        {/* Навигация */}
        <nav className="flex gap-8">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-white font-federo text-base leading-[19px] ${
                  isActive ? 'underline decoration-[#01A9B4] underline-offset-4' : 'hover:text-[#01A9B4]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Поиск, профиль и корзина */}
        <div className="flex items-center gap-4">
          <SearchBar />
          <Link href="/profile" aria-label="Профиль">
            <div className="w-8 h-8 bg-white rounded-full" />
          </Link>

          <Link href="/cart" aria-label="Корзина" className="relative">
            <div className="w-6 h-6 bg-white rounded" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#51A8B1] rounded-full text-[10px] text-white flex items-center justify-center">
              1
            </span>
          </Link>
        </div>
      </div>

      {/* Разделительная линия */}
      <div className="absolute bottom-0 left-0 w-full h-px border-t border-[rgba(86,178,128,0.2)]"></div>
    </header>
  );
}
