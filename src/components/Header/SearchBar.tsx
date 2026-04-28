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
        className="text-white hover:text-[#01A9B4] transition"
      >
        <Search className="w-5 h-5" />
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input
        autoFocus
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Найти букет..."
        className="w-40 lg:w-56 px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm placeholder:text-white/50 focus:outline-none focus:border-[#01A9B4]"
      />
      <button type="submit" aria-label="Найти" className="text-white hover:text-[#01A9B4] transition">
        <Search className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={() => { setOpen(false); setQuery(''); }}
        aria-label="Закрыть поиск"
        className="text-white/60 hover:text-white transition"
      >
        <X className="w-4 h-4" />
      </button>
    </form>
  );
}
