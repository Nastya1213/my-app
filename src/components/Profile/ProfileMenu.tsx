import React from 'react';

interface ProfileItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export default function ProfileItem({
  icon,
  label,
  value,
}: ProfileItemProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl border">
      <div className="text-[#01A9B4]">
        {icon}
      </div>

      <div className="flex flex-col">
        <span className="text-sm text-gray-500">
          {label}
        </span>
        <span className="text-lg">
          {value}
        </span>
      </div>
    </div>
  );
}
