'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, UserRound } from 'lucide-react';
import SearchBar from './SearchBar';
import { useCartStore } from '@/store/cartStore';

export default function Header() {
  const pathname = usePathname();
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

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
          <Link
            href="/profile"
            aria-label="Профиль"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[#8cd6dc] hover:bg-white/15 hover:text-[#d8f5f7]"
          >
            <UserRound className="h-5 w-5" strokeWidth={1.8} />
          </Link>

          <Link
            href="/cart"
            aria-label="Корзина"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[#8cd6dc] hover:bg-white/15 hover:text-[#d8f5f7]"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#51A8B1] px-1 text-[10px] text-white">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Разделительная линия */}
      <div className="absolute bottom-0 left-0 w-full h-px border-t border-[rgba(86,178,128,0.2)]"></div>
    </header>
  );
}
