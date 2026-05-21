'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';

export default function SearchBar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/catalog?search=${encodeURIComponent(trimmed)}`);
      setOpen(false);
      setQuery('');
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        aria-label="Поиск"
        className="group flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-white transition hover:border-[#8cd6dc] hover:bg-white/15"
      >
        <Search className="h-4 w-4 transition group-hover:text-[#d8f5f7]" />
        <span className="font-federo text-sm uppercase tracking-[0.14em] text-white/85 transition group-hover:text-white">
          Поиск
        </span>
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2 pl-4 text-white backdrop-blur-sm"
    >
      <Search className="h-4 w-4 text-white/65" />
      <input
        autoFocus
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Найти букет..."
        className="w-36 bg-transparent text-sm text-white placeholder:text-white/45 focus:outline-none lg:w-52"
      />
      <button
        type="submit"
        aria-label="Найти"
        className="flex h-8 min-w-8 items-center justify-center rounded-full bg-[#51A8B1] px-3 text-white transition hover:opacity-90"
      >
        <Search className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => {
          setOpen(false);
          setQuery('');
        }}
        aria-label="Закрыть поиск"
        className="flex h-8 w-8 items-center justify-center rounded-full text-white/55 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </form>
  );
}
