import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface ProfileItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  highlight?: boolean;
}

export default function ProfileItem({
  icon,
  label,
  value,
  href,
  highlight = false,
}: ProfileItemProps) {
  const content = (
    <div
      className={`
        flex items-center justify-between gap-4 rounded-[24px] border p-5 mb-4 transition
        ${highlight ? 'border-[#51A8B1] bg-[#f4fbfb] shadow-[0_14px_40px_rgba(1,169,180,0.08)]' : 'border-[#dbe4e6] bg-white'}
        ${href ? 'cursor-pointer hover:border-[#51A8B1] hover:bg-[#f8fcfc]' : ''}
      `}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f4f8f8] text-[#01A9B4]">
          {icon}
        </div>

        <div className="flex flex-col">
          <span className="text-sm uppercase tracking-[0.12em] text-[#787F87]">
            {label}
          </span>
          <span className="mt-1 font-federo text-lg text-[#303337]">
            {value}
          </span>
        </div>
      </div>

      {href && (
        <ChevronRight className="shrink-0 text-[#01A9B4]" />
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
