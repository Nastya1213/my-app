'use client';

import { useState } from 'react';
import {
  addUserAddressAction,
  updateUserAddressAction,
  deleteUserAddressAction,
} from '@/app/actions/address.actions';
import AddressForm from '@/components/Profile/AddressForm';
import { Plus, Pencil, Trash } from 'lucide-react';
import type { UserAddress } from '@/types/UserAddress';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface AddressesClientProps {
  initialAddresses: UserAddress[];
  userId: string;
}

export default function AddressesClient({
  initialAddresses,
  userId,
}: AddressesClientProps) {
  const [addresses, setAddresses] = useState<UserAddress[]>(initialAddresses);
  const [editing, setEditing] = useState<UserAddress | null>(null);
  const [adding, setAdding] = useState(false);

  async function handleDelete(id: number) {
    await deleteUserAddressAction(id);
    setAddresses(prev => prev.filter(a => a.id !== id));
  }

  return (
    <div className="font-federo space-y-6">
      <Link
        href="/profile"
        className="flex items-center gap-2 text-[#01A9B4] hover:underline"
      >
        <ArrowLeft size={18} />
        Назад в профиль
      </Link>
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl text-[#2d3033]">Сохранённые адреса</h2>

        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 text-[#01A9B4] hover:opacity-80 transition"
        >
          <Plus size={18} />
          Добавить адрес
        </button>
      </div>

      {/* Form */}
      {(adding || editing) && (
        <div className="border border-[#787F87]/20 rounded-2xl p-6 bg-white">
          <AddressForm
            initialData={editing}
            onSubmit={async (data: Omit<UserAddress, 'id' | 'user'>) => {
              if (editing) {
                await updateUserAddressAction(editing.id, data);
                setAddresses(prev =>
                  prev.map(a =>
                    a.id === editing.id ? { ...a, ...data } : a
                  )
                );
              } else {
                const newAddress = await addUserAddressAction(userId, data);
                setAddresses(prev => [newAddress, ...prev]);
              }

              setAdding(false);
              setEditing(null);
            }}
            onClose={() => {
              setAdding(false);
              setEditing(null);
            }}
          />
        </div>
      )}

      {/* List */}
      <div className="space-y-4">
        {addresses.map(addr => (
          <div
            key={addr.id}
            className="border border-[#787F87]/20 rounded-2xl p-5 flex justify-between items-start hover:shadow-sm transition"
          >
            <div className="space-y-1">
              {addr.title && (
                <p className="text-lg text-[#303337]">
                  {addr.title}
                </p>
              )}

              <p className="text-md text-[#303337]/70">
                {addr.address}
              </p>

              {(addr.entrance || addr.floor || addr.apartment) && (
                <p className="text-sm text-[#303337]/50">
                  {[
                    addr.entrance && `подъезд ${addr.entrance}`,
                    addr.floor && `этаж ${addr.floor}`,
                    addr.apartment && `кв. ${addr.apartment}`,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              )}
            </div>

            <div className="flex gap-4 text-[#787F87]">
              <button
                onClick={() => setEditing(addr)}
                className="hover:text-[#01A9B4] transition"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => handleDelete(addr.id)}
                className="hover:text-red-500 transition"
              >
                <Trash size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {addresses.length === 0 && !adding && (
        <p className="text-[#787F87]/60">
          У вас пока нет сохранённых адресов
        </p>
      )}
    </div>
  );
}
