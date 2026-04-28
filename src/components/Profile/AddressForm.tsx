'use client';

import { useState } from 'react';

export default function AddressForm({
  initialData,
  onSubmit,
  onClose,
}: any) {
  const [form, setForm] = useState({
    title: initialData?.title || '',
    address: initialData?.address || '',
    entrance: initialData?.entrance || '',
    floor: initialData?.floor || '',
    apartment: initialData?.apartment || '',
  });

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-4 font-federo"
    >
      <h3 className="text-lg text-[#787F87]">
        {initialData ? 'Редактировать адрес' : 'Новый адрес'}
      </h3>

      <input
        placeholder="Название (Дом, Работа)"
        value={form.title}
        onChange={e => setForm(prev => ({ ...prev, title: e.target.value }))}
        className="w-full border border-[#787F87]/30 rounded-xl px-4 py-2 focus:outline-none focus:border-[#01A9B4]"
      />

      <input
        placeholder="Адрес"
        required
        value={form.address}
        onChange={e => setForm(prev => ({ ...prev, address: e.target.value }))}
        className="w-full border border-[#787F87]/30 rounded-xl px-4 py-2 focus:outline-none focus:border-[#01A9B4]"
      />

      <div className="grid grid-cols-3 gap-3">
        <input
          placeholder="Подъезд"
          value={form.entrance}
          onChange={e =>
            setForm(prev => ({ ...prev, entrance: e.target.value }))
          }
          className="border border-[#787F87]/30 rounded-xl px-3 py-2 focus:outline-none focus:border-[#01A9B4]"
        />
        <input
          placeholder="Этаж"
          value={form.floor}
          onChange={e =>
            setForm(prev => ({ ...prev, floor: e.target.value }))
          }
          className="border border-[#787F87]/30 rounded-xl px-3 py-2 focus:outline-none focus:border-[#01A9B4]"
        />
        <input
          placeholder="Кв."
          value={form.apartment}
          onChange={e =>
            setForm(prev => ({ ...prev, apartment: e.target.value }))
          }
          className="border border-[#787F87]/30 rounded-xl px-3 py-2 focus:outline-none focus:border-[#01A9B4]"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-[#01A9B4] text-white py-2 rounded-xl hover:opacity-90 transition"
        >
          Сохранить
        </button>

        <button
          type="button"
          onClick={onClose}
          className="flex-1 border border-[#787F87]/40 text-[#787F87] py-2 rounded-xl hover:bg-[#787F87]/5 transition"
        >
          Отмена
        </button>
      </div>
    </form>
  );
}
