'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Mail, Phone, Package, Home, LogOut, Pencil, X } from 'lucide-react';
import ProfileItem from './ProfileItem';
import { signOut } from 'next-auth/react';
import { updateProfileAction } from '@/app/actions/profile.actions';

function formatDateForDisplay(dateStr: string | null): string {
  if (!dateStr) return 'Не указана';
  // dateStr может быть "YYYY-MM-DD" или "YYYY-MM-DDT..."
  const parts = dateStr.substring(0, 10).split('-');
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }
  return dateStr;
}

function formatDateForInput(dateStr: string | null): string {
  if (!dateStr) return '';
  // уже "YYYY-MM-DD" — вернуть как есть для input[type=date]
  if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) return dateStr.substring(0, 10);
  // "DD.MM.YYYY" → "YYYY-MM-DD"
  const parts = dateStr.split('.');
  if (parts.length === 3) return `${parts[2]}-${parts[1]}-${parts[0]}`;
  return dateStr;
}

function isoToDDMMYYYY(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.substring(0, 10).split('-');
  if (parts.length === 3) return `${parts[2]}.${parts[1]}.${parts[0]}`;
  return dateStr;
}

export default function ProfileView({ user }: { user: any }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [firstName, setFirstName] = useState(user.first_name || '');
  const [lastName, setLastName] = useState(user.last_name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [birthDate, setBirthDate] = useState(formatDateForInput(user.birth_date));

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/' });
  };

  const handleSave = async () => {
    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.set('first_name', firstName);
    formData.set('last_name', lastName);
    formData.set('phone', phone);
    formData.set('birth_date', birthDate ? isoToDDMMYYYY(birthDate) : '');

    const result = await updateProfileAction(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    setEditing(false);
    setLoading(false);
    router.refresh();
  };

  const handleCancel = () => {
    setFirstName(user.first_name || '');
    setLastName(user.last_name || '');
    setPhone(user.phone || '');
    setBirthDate(formatDateForInput(user.birth_date));
    setError('');
    setEditing(false);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10 font-federo">
      {/* Левая колонка */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-40 h-40 rounded-full overflow-hidden bg-gray-200">
          <Image
            src={user.image || '/avatar-placeholder.png'}
            alt={user.name}
            fill
            className="object-cover"
          />
        </div>
        <h2 className="text-xl">{user.name}</h2>
      </div>

      {/* Правая колонка */}
      <div className="flex flex-col gap-6">
        {editing ? (
          <>
            {/* Форма редактирования */}
            <div className="space-y-4 max-w-sm">
              <div>
                <label className="block text-sm text-gray-500 mb-1.5">Имя</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1.5">Фамилия</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1.5">Телефон</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+7 (999) 123-45-67"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1.5">
                  Дата рождения
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 h-12 rounded-full bg-[#01A9B4] text-white hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? 'Сохранение...' : 'Сохранить'}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="h-12 px-6 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition flex items-center gap-2"
                >
                  <X size={16} />
                  Отмена
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Просмотр профиля */}
            <ProfileItem icon={<Mail />} label="Email" value={user.email} />
            <ProfileItem
              icon={<Phone />}
              label="Телефон"
              value={user.phone || 'Не указан'}
            />
            <ProfileItem
              icon={<Calendar />}
              label="Дата рождения"
              value={formatDateForDisplay(user.birth_date)}
            />
            <ProfileItem
              icon={<Package />}
              label="Мои заказы"
              value="Перейти к заказам"
              href="/profile/orders"
              highlight
            />
            <ProfileItem
              icon={<Home />}
              label="Мои адреса"
              value="Перейти к адресам"
              href="/profile/addresses"
              highlight
            />

            <button
              onClick={() => setEditing(true)}
              className="mt-6 w-full max-w-sm h-14 rounded-full bg-[#01A9B4] text-white hover:opacity-90 transition flex items-center justify-center gap-2"
            >
              <Pencil size={18} />
              Редактировать профиль
            </button>
            <button
              onClick={handleLogout}
              className="w-full max-w-sm h-14 rounded-full border border-red-400 text-red-500 hover:bg-red-50 transition flex items-center justify-center gap-2"
            >
              <LogOut size={18} />
              Выйти из аккаунта
            </button>
          </>
        )}
      </div>
    </div>
  );
}
