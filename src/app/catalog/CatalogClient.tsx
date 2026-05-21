'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import {
  ArrowUpRight,
  ChevronDown,
  Sparkles,
  SlidersHorizontal,
  Tag,
  X,
} from 'lucide-react';

interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  image?: string | null;
}

interface Props {
  products: Product[];
  categories: Category[];
  currentCategory?: number;
  currentSort?: string;
  currentMinPrice?: number;
  currentMaxPrice?: number;
  currentSearch?: string;
}

const SORT_OPTIONS = [
  { value: '', label: 'По умолчанию' },
  { value: 'price_asc', label: 'Сначала дешевле' },
  { value: 'price_desc', label: 'Сначала дороже' },
  { value: 'name_asc', label: 'По названию А-Я' },
  { value: 'name_desc', label: 'По названию Я-А' },
  { value: 'newest', label: 'Новинки' },
];

export default function CatalogClient({
  products,
  categories,
  currentCategory,
  currentSort,
  currentMinPrice,
  currentMaxPrice,
  currentSearch,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(currentMinPrice?.toString() ?? '');
  const [maxPrice, setMaxPrice] = useState(currentMaxPrice?.toString() ?? '');
  const [showFilters, setShowFilters] = useState(false);
  const [showSort, setShowSort] = useState(false);

  const buildUrl = useCallback(
    (overrides: Record<string, string | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(overrides)) {
        if (val) {
          params.set(key, val);
        } else {
          params.delete(key);
        }
      }
      return `/catalog?${params.toString()}`;
    },
    [searchParams]
  );

  const handleCategoryClick = (catId?: number) => {
    router.push(
      buildUrl({
        category: catId?.toString(),
      }),
      { scroll: false }
    );
  };

  const handleSortChange = (sort: string) => {
    router.push(buildUrl({ sort: sort || undefined }), { scroll: false });
    setShowSort(false);
  };

  const handlePriceApply = () => {
    router.push(
      buildUrl({
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
      }),
      { scroll: false }
    );
    setShowFilters(false);
  };

  const handleResetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    router.push('/catalog', { scroll: false });
  };

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === currentSort)?.label ?? 'По умолчанию';

  const hasActiveFilters = Boolean(
    currentCategory || currentMinPrice || currentMaxPrice || currentSort || currentSearch
  );

  const selectedCategoryName = useMemo(() => {
    if (!currentCategory) return 'Все композиции';
    return categories.find((c) => c.id === currentCategory)?.name ?? 'Категория';
  }, [categories, currentCategory]);

  const derivedMinPrice = useMemo(() => {
    if (!products.length) return 0;
    return Math.min(...products.map((product) => Number(product.price)));
  }, [products]);

  const derivedMaxPrice = useMemo(() => {
    if (!products.length) return 0;
    return Math.max(...products.map((product) => Number(product.price)));
  }, [products]);

  const activeBadges = [
    currentCategory ? `Категория: ${selectedCategoryName}` : null,
    currentSearch ? `Поиск: ${currentSearch}` : null,
    currentMinPrice ? `От ${currentMinPrice} ₽` : null,
    currentMaxPrice ? `До ${currentMaxPrice} ₽` : null,
    currentSort ? currentSortLabel : null,
  ].filter(Boolean) as string[];

  return (
    <main className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbfb_0%,#ffffff_32%,#f5f9f9_100%)]">
      <div className="pointer-events-none absolute left-0 top-8 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-28 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <section className="relative overflow-hidden rounded-[36px] bg-[#787F87] px-6 py-8 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] sm:px-8 md:px-10 md:py-10">
          <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.18),_transparent_50%)]" />
          <div className="absolute right-12 top-10 h-24 w-24 rounded-full border border-white/15" />
          <div className="absolute bottom-8 right-24 h-32 w-32 rounded-full bg-white/10 blur-sm" />

          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="font-federo text-sm uppercase tracking-[0.35em] text-[#d2eef1]">
                Каталог Bulvar Cvetov
              </p>
              <h1 className="mt-5 max-w-3xl font-federo text-4xl leading-[1.02] sm:text-5xl md:text-6xl">
                Цветочные композиции для ярких признаний, подарков и поводов без повода.
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/78 sm:text-base">
                Собрали каталог так, чтобы в нём было удобно искать как лаконичные
                букеты на каждый день, так и выразительные композиции для особенных
                событий.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85">
                  {products.length} товаров в подборке
                </div>
                <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85">
                  {selectedCategoryName}
                </div>
                {currentSearch && (
                  <div className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/85">
                    Запрос: {currentSearch}
                  </div>
                )}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#c8f5f8]" />
                  <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#d8eff1]">
                    Диапазон цен
                  </p>
                </div>
                <p className="mt-4 text-3xl font-federo">
                  {derivedMinPrice} - {derivedMaxPrice} ₽
                </p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  От небольших композиций до акцентных букетов для важных событий.
                </p>
              </div>

              <div className="rounded-[28px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                  <Tag className="h-5 w-5 text-[#c8f5f8]" />
                  <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#d8eff1]">
                    Категории
                  </p>
                </div>
                <p className="mt-4 text-3xl font-federo">{categories.length}</p>
                <p className="mt-2 text-sm leading-6 text-white/72">
                  Подборки для разных настроений, сезонов и поводов.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-[32px] border border-[#d9e5e7] bg-white/90 p-4 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm sm:p-6">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#01A9B4]">
                Навигация по каталогу
              </p>
              <p className="mt-2 text-sm leading-6 text-[#68737a]">
                Фильтруй коллекцию по категории, цене и способу сортировки, чтобы быстрее найти нужную композицию.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex h-12 items-center gap-2 rounded-full border px-5 text-sm transition ${
                  showFilters || currentMinPrice || currentMaxPrice
                    ? 'border-[#01A9B4] bg-[#01A9B4]/8 text-[#01A9B4]'
                    : 'border-[#d6e1e3] text-[#667178] hover:border-[#b8cccf]'
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                Фильтры
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowSort(!showSort)}
                  className={`flex h-12 items-center gap-2 rounded-full border px-5 text-sm transition ${
                    currentSort
                      ? 'border-[#01A9B4] bg-[#01A9B4]/8 text-[#01A9B4]'
                      : 'border-[#d6e1e3] text-[#667178] hover:border-[#b8cccf]'
                  }`}
                >
                  {currentSortLabel}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${showSort ? 'rotate-180' : ''}`}
                  />
                </button>

                {showSort && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowSort(false)} />
                    <div className="absolute right-0 top-full z-20 mt-3 min-w-[230px] rounded-[24px] border border-[#d9e5e7] bg-white p-2 shadow-xl">
                      {SORT_OPTIONS.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => handleSortChange(opt.value)}
                          className={`w-full rounded-[18px] px-4 py-3 text-left text-sm transition ${
                            (currentSort ?? '') === opt.value
                              ? 'bg-[#01A9B4]/8 font-medium text-[#01A9B4]'
                              : 'text-[#4f5a61] hover:bg-[#f3f8f8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {hasActiveFilters && (
                <button
                  onClick={handleResetFilters}
                  className="flex h-12 items-center gap-2 rounded-full px-4 text-sm text-[#7c878d] transition hover:bg-[#f2f6f6] hover:text-[#4f5a61]"
                >
                  <X className="h-4 w-4" />
                  Сбросить
                </button>
              )}
            </div>
          </div>

          {activeBadges.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {activeBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-[#f3f8f8] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[#667178]"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}

          {showFilters && (
            <div className="mt-6 rounded-[28px] bg-[#f6fbfb] p-5 ring-1 ring-[#e1ecee] sm:p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-end">
                <div>
                  <label className="mb-2 block text-sm uppercase tracking-[0.12em] text-[#7a858c]">
                    Цена от
                  </label>
                  <input
                    type="number"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="0"
                    min={0}
                    className="h-12 w-full rounded-full border border-[#d6e1e3] bg-white px-5 text-sm text-[#303337] outline-none transition focus:border-[#01A9B4] md:w-44"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm uppercase tracking-[0.12em] text-[#7a858c]">
                    Цена до
                  </label>
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="99999"
                    min={0}
                    className="h-12 w-full rounded-full border border-[#d6e1e3] bg-white px-5 text-sm text-[#303337] outline-none transition focus:border-[#01A9B4] md:w-44"
                  />
                </div>
                <button
                  onClick={handlePriceApply}
                  className="flex h-12 items-center justify-center rounded-full bg-[#51A8B1] px-6 font-federo text-base uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                >
                  Применить
                </button>
              </div>
            </div>
          )}
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
          <aside className="rounded-[32px] border border-[#d9e5e7] bg-white/90 p-5 shadow-[0_18px_60px_rgba(1,169,180,0.06)] backdrop-blur-sm lg:sticky lg:top-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#01A9B4]">
                  Категории
                </p>
                <p className="mt-2 text-sm leading-6 text-[#68737a]">
                  Выбери настроение или повод и сузь подборку.
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#01A9B4]" />
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                onClick={() => handleCategoryClick(undefined)}
                className={`w-full rounded-[20px] px-4 py-3 text-left font-federo text-base transition ${
                  !currentCategory
                    ? 'bg-[#01A9B4] text-white shadow-[0_12px_30px_rgba(1,169,180,0.22)]'
                    : 'bg-[#f5f9f9] text-[#465157] hover:bg-[#edf4f4]'
                }`}
              >
                Все товары
              </button>

              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => handleCategoryClick(c.id)}
                  className={`w-full rounded-[20px] px-4 py-3 text-left font-federo text-base transition ${
                    currentCategory === c.id
                      ? 'bg-[#01A9B4] text-white shadow-[0_12px_30px_rgba(1,169,180,0.22)]'
                      : 'bg-[#f5f9f9] text-[#465157] hover:bg-[#edf4f4]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </aside>

          <section className="rounded-[32px] border border-[#d9e5e7] bg-white/92 p-5 shadow-[0_18px_60px_rgba(1,169,180,0.06)] backdrop-blur-sm sm:p-6">
            {products.length === 0 ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[28px] bg-[linear-gradient(180deg,#f8fcfc_0%,#f3f7f7_100%)] px-6 text-center">
                <p className="font-federo text-3xl text-[#303337]">Ничего не найдено</p>
                <p className="mt-3 max-w-md text-sm leading-6 text-[#7c878d]">
                  Попробуй изменить категорию, диапазон цены или очистить фильтры,
                  чтобы увидеть больше цветочных композиций.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="mt-7 flex h-12 items-center justify-center rounded-full bg-[#51A8B1] px-6 font-federo text-base uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                >
                  Сбросить фильтры
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6 flex flex-col gap-3 border-b border-[#eef3f4] pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-federo text-2xl text-[#303337]">{selectedCategoryName}</p>
                    <p className="mt-2 text-sm leading-6 text-[#7c878d]">
                      {products.length}{' '}
                      {products.length === 1
                        ? 'товар'
                        : products.length < 5
                          ? 'товара'
                          : 'товаров'}{' '}
                      в текущей подборке
                    </p>
                  </div>

                  <div className="rounded-full bg-[#f4f8f8] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#68737a]">
                    Сортировка: {currentSortLabel}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {products.map((p) => (
                    <ProductCard
                      key={p.id}
                      id={p.id}
                      name={p.name}
                      price={p.price}
                      image={p.image ? { id: p.image } : null}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
