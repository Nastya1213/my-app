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
        flex items-center justify-between gap-4 p-4 rounded-2xl border transition
        ${highlight ? 'border-[#01A9B4] bg-[#01A9B4]/5' : ''}
        ${href ? 'hover:bg-gray-50 cursor-pointer' : ''}
      `}
    >
      <div className="flex items-center gap-4">
        <div className="text-[#01A9B4]">{icon}</div>

        <div className="flex flex-col">
          <span className="text-sm text-gray-500">{label}</span>
          <span className="text-lg">{value}</span>
        </div>
      </div>

      {href && (
        <ChevronRight className="text-[#01A9B4]" />
      )}
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
