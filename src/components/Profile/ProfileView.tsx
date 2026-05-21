'use client';

import { updateProfileAction } from '@/app/actions/profile.actions';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Home,
  LogOut,
  Mail,
  Package,
  Pencil,
  Phone,
  UserRound,
  X,
} from 'lucide-react';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import ProfileItem from './ProfileItem';

type ProfileUser = {
  id: string;
  first_name: string;
  last_name: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  birth_date?: string | null;
  is_active?: boolean;
};

function formatDateForDisplay(dateStr: string | null | undefined): string {
  if (!dateStr) return 'Не указана';
  const parts = dateStr.substring(0, 10).split('-');
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }
  return dateStr;
}

function formatDateForInput(dateStr: string | null | undefined): string {
  if (!dateStr) return '';
  if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) return dateStr.substring(0, 10);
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

function getInitials(user: ProfileUser) {
  const fullName = `${user.first_name || ''} ${user.last_name || ''}`.trim();
  const source = fullName || user.email || 'Пользователь';
  const words = source.split(/[\s@._-]+/).filter(Boolean);
  return words
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('');
}

const inputClass =
  'h-14 w-full rounded-full border border-[#d2dbde] bg-[#fbfcfc] px-6 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white';

const datePickerButtonClass =
  'flex h-14 w-full items-center justify-start rounded-full border border-[#d2dbde] bg-[#fbfcfc] px-6 font-federo text-lg text-[#303337] outline-none transition focus:border-[#01A9B4] focus:bg-white';

const monthNames = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

function formatDateKey(value: Date) {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function buildCalendarDays(monthDate: Date) {
  const year = monthDate.getFullYear();
  const month = monthDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
}

function getInitialCalendarMonth(dateStr: string) {
  if (!dateStr) return new Date();
  const [year, month] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, 1);
}

export default function ProfileView({ user }: { user: ProfileUser }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [firstName, setFirstName] = useState(user.first_name || '');
  const [lastName, setLastName] = useState(user.last_name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [birthDate, setBirthDate] = useState(formatDateForInput(user.birth_date));
  const [savedFirstName, setSavedFirstName] = useState(user.first_name || '');
  const [savedLastName, setSavedLastName] = useState(user.last_name || '');
  const [savedPhone, setSavedPhone] = useState(user.phone || '');
  const [savedBirthDate, setSavedBirthDate] = useState(
    formatDateForInput(user.birth_date)
  );
  const [isBirthCalendarOpen, setIsBirthCalendarOpen] = useState(false);
  const [birthCalendarMonth, setBirthCalendarMonth] = useState(() =>
    getInitialCalendarMonth(formatDateForInput(user.birth_date))
  );

  const displayName =
    `${savedFirstName || ''} ${savedLastName || ''}`.trim() ||
    user.name ||
    user.email ||
    'Профиль';

  const initials = getInitials(user);
  const today = formatDateKey(new Date());
  const birthCalendarDays = buildCalendarDays(birthCalendarMonth);
  const birthDateLabel = birthDate
    ? formatDateForDisplay(birthDate)
    : 'Выберите дату';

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

    setSavedFirstName(firstName);
    setSavedLastName(lastName);
    setSavedPhone(phone);
    setSavedBirthDate(birthDate);
    setIsBirthCalendarOpen(false);
    setEditing(false);
    setLoading(false);
    router.refresh();
  };

  const handleCancel = () => {
    setFirstName(savedFirstName);
    setLastName(savedLastName);
    setPhone(savedPhone);
    setBirthDate(savedBirthDate);
    setBirthCalendarMonth(getInitialCalendarMonth(savedBirthDate));
    setIsBirthCalendarOpen(false);
    setError('');
    setEditing(false);
  };

  const changeBirthCalendarMonth = (direction: -1 | 1) => {
    setBirthCalendarMonth(
      (currentMonth) =>
        new Date(
          currentMonth.getFullYear(),
          currentMonth.getMonth() + direction,
          1
        )
    );
  };

  const selectBirthDate = (day: number) => {
    const nextDate = new Date(
      birthCalendarMonth.getFullYear(),
      birthCalendarMonth.getMonth(),
      day
    );

    setBirthDate(formatDateKey(nextDate));
    setIsBirthCalendarOpen(false);
  };

  return (
    <div className={`space-y-8 ${isBirthCalendarOpen ? 'pb-80' : ''}`}>
      <section className="relative overflow-hidden rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8 lg:p-10">
        <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-white/15" />
        <div className="absolute bottom-8 right-20 h-28 w-28 rounded-full bg-white/10 blur-sm" />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-federo text-sm uppercase tracking-[0.32em] text-[#d8eff1]">
              Личный кабинет
            </p>
            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[28px] border border-white/15 bg-white/10 font-federo text-4xl text-white shadow-inner">
                {initials || <UserRound className="h-10 w-10" />}
              </div>
              <div>
                <h1 className="font-federo text-4xl leading-tight md:text-5xl">
                  {displayName}
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
                  Здесь хранятся контакты для быстрых заказов, адреса доставки
                  и история букетов.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-3 text-[#d8eff1]">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-federo text-sm uppercase tracking-[0.18em]">
                {user.is_active ? 'Email подтверждён' : 'Email ожидает проверки'}
              </span>
            </div>
            <p className="mt-2 text-sm text-white/70">{user.email}</p>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
        <section className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-6 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm md:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-federo text-sm uppercase tracking-[0.24em] text-[#01A9B4]">
                Данные профиля
              </p>
              <h2 className="mt-2 font-federo text-3xl text-[#303337]">
                Контакты
              </h2>
            </div>

            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#51A8B1] px-6 font-federo text-base uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                <Pencil size={17} />
                Редактировать
              </button>
            )}
          </div>

          {editing ? (
            <div className="relative z-20 mt-8 space-y-5 overflow-visible">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    Имя
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    Фамилия
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    Телефон
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (999) 123-45-67"
                    className={inputClass}
                  />
                </div>
                <div className="relative space-y-2">
                  <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    Дата рождения
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setIsBirthCalendarOpen((isOpen) => !isOpen)
                    }
                    className={datePickerButtonClass}
                  >
                    <Calendar className="mr-3 h-5 w-5 text-[#51A8B1]" />
                    {birthDateLabel}
                  </button>

                  {isBirthCalendarOpen && (
                    <div className="absolute left-0 top-[calc(100%+12px)] z-[100] w-full min-w-0 rounded-[28px] border border-[#dbe4e6] bg-white p-4 shadow-[0_24px_80px_rgba(48,51,55,0.16)] sm:min-w-[320px]">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => changeBirthCalendarMonth(-1)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe4e6] text-[#667178] transition hover:border-[#51A8B1] hover:text-[#01A9B4]"
                          aria-label="Предыдущий месяц"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <p className="font-federo text-xl text-[#303337]">
                          {monthNames[birthCalendarMonth.getMonth()]}{' '}
                          {birthCalendarMonth.getFullYear()}
                        </p>
                        <button
                          type="button"
                          onClick={() => changeBirthCalendarMonth(1)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dbe4e6] text-[#667178] transition hover:border-[#51A8B1] hover:text-[#01A9B4]"
                          aria-label="Следующий месяц"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs uppercase tracking-[0.12em] text-[#9aa5aa]">
                        {weekDays.map((weekDay) => (
                          <span key={weekDay} className="py-2">
                            {weekDay}
                          </span>
                        ))}
                      </div>

                      <div className="mt-1 grid grid-cols-7 gap-1">
                        {birthCalendarDays.map((day, index) => {
                          if (!day) {
                            return (
                              <span
                                key={`empty-${index}`}
                                className="aspect-square"
                              />
                            );
                          }

                          const dateValue = new Date(
                            birthCalendarMonth.getFullYear(),
                            birthCalendarMonth.getMonth(),
                            day
                          );
                          const dateKey = formatDateKey(dateValue);
                          const isFuture = dateKey > today;
                          const isSelected = dateKey === birthDate;
                          const isToday = dateKey === today;

                          return (
                            <button
                              key={dateKey}
                              type="button"
                              onClick={() => selectBirthDate(day)}
                              disabled={isFuture}
                              className={`aspect-square rounded-full text-sm transition ${
                                isSelected
                                  ? 'bg-[#51A8B1] font-medium text-white shadow-[0_10px_24px_rgba(1,169,180,0.22)]'
                                  : isFuture
                                    ? 'cursor-not-allowed text-[#c7cfd2]'
                                    : 'text-[#303337] hover:bg-[#f4f8f8] hover:text-[#01A9B4]'
                              } ${isToday && !isSelected ? 'ring-1 ring-[#51A8B1]/40' : ''}`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div className="rounded-[24px] border border-[#f0c8c8] bg-[#fff6f6] px-5 py-4 text-sm leading-6 text-[#b55252]">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? 'Сохранение...' : 'Сохранить'}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="flex h-14 items-center justify-center gap-2 rounded-full border border-[#d2dbde] px-8 font-federo text-lg uppercase tracking-[0.08em] text-[#667178] transition hover:bg-[#f4f8f8]"
                >
                  <X size={17} />
                  Отмена
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-4">
              <ProfileItem icon={<Mail />} label="Email" value={user.email || 'Не указан'} />
              <ProfileItem
                icon={<Phone />}
                label="Телефон"
                value={savedPhone || 'Не указан'}
              />
              <ProfileItem
                icon={<Calendar />}
                label="Дата рождения"
                value={formatDateForDisplay(savedBirthDate)}
              />
            </div>
          )}
        </section>

        <aside className="space-y-4 ">
          <ProfileItem
            icon={<Package />}
            label="Мои заказы"
            value="История и статусы"
            href="/profile/orders"
            highlight
          />
          <ProfileItem
            icon={<Home />}
            label="Мои адреса"
            value="Адреса доставки"
            href="/profile/addresses"
            highlight
          />

          <div className="rounded-[28px] border border-[#dbe4e6] bg-[#f4f8f8] p-5">
            <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#01A9B4]">
              Быстрое оформление
            </p>
            <p className="mt-3 text-sm leading-6 text-[#667178]">
              Заполненные контакты автоматически помогут быстрее оформить
              следующий заказ.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full border border-[#efb6b6] bg-white font-federo text-lg uppercase tracking-[0.08em] text-[#c85c5c] transition hover:bg-[#fff6f6]"
          >
            <LogOut size={18} />
            Выйти
          </button>
        </aside>
      </div>
    </div>
  );
}
