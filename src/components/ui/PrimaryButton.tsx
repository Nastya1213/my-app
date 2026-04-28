// components/PrimaryButtonLink.tsx
import Link from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface PrimaryButtonLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  prefetch?: boolean;
}

export default function PrimaryButtonLink({
  href,
  children,
  className = '',
  prefetch = false,
}: PrimaryButtonLinkProps) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={`
        flex items-center justify-center
        w-[242px] h-[56px]
        bg-[#51A8B1] text-white
        font-federo text-[20.6452px] leading-[24px]
        rounded-[1000px]
        ${className}
      `}
    >
      {children}
    </Link>
  );
}