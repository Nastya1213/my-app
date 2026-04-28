'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';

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
      })
    );
  };

  const handleSortChange = (sort: string) => {
    router.push(buildUrl({ sort: sort || undefined }));
    setShowSort(false);
  };

  const handlePriceApply = () => {
    router.push(
      buildUrl({
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
      })
    );
    setShowFilters(false);
  };

  const handleResetFilters = () => {
    setMinPrice('');
    setMaxPrice('');
    router.push('/catalog');
  };

  const currentSortLabel =
    SORT_OPTIONS.find((o) => o.value === currentSort)?.label ?? 'По умолчанию';

  const hasActiveFilters =
    currentCategory || currentMinPrice || currentMaxPrice || currentSort || currentSearch;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Заголовок и контролы */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-federo text-2xl sm:text-3xl text-dark-blue">
            Каталог
          </h1>
          {currentSearch && (
            <p className="text-sm text-dark-gray mt-1">
              Результаты поиска: &laquo;{currentSearch}&raquo;
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Кнопка фильтров (мобильная + десктоп) */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition ${
              showFilters || currentMinPrice || currentMaxPrice
                ? 'border-[#01A9B4] text-[#01A9B4] bg-[#01A9B4]/5'
                : 'border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Фильтры
          </button>

          {/* Сортировка */}
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition ${
                currentSort
                  ? 'border-[#01A9B4] text-[#01A9B4] bg-[#01A9B4]/5'
                  : 'border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {currentSortLabel}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showSort ? 'rotate-180' : ''}`}
              />
            </button>

            {showSort && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setShowSort(false)}
                />
                <div className="absolute right-0 top-full mt-2 z-20 bg-white rounded-xl border border-gray-200 shadow-lg py-1 min-w-[200px]">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleSortChange(opt.value)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition hover:bg-gray-50 ${
                        (currentSort ?? '') === opt.value
                          ? 'text-[#01A9B4] font-medium'
                          : 'text-gray-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Сброс фильтров */}
          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="flex items-center gap-1 px-3 py-2.5 text-sm text-gray-500 hover:text-gray-700 transition"
            >
              <X className="w-4 h-4" />
              Сбросить
            </button>
          )}
        </div>
      </div>

      {/* Панель фильтров по цене */}
      {showFilters && (
        <div className="mb-6 p-5 bg-light-bg rounded-2xl border border-gray-100">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div>
              <label className="block text-sm text-gray-500 mb-1.5">
                Цена от
              </label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="0"
                min={0}
                className="w-full sm:w-36 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1.5">
                Цена до
              </label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="99999"
                min={0}
                className="w-full sm:w-36 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#01A9B4] transition"
              />
            </div>
            <button
              onClick={handlePriceApply}
              className="px-6 py-2.5 bg-[#01A9B4] text-white rounded-xl text-sm font-medium hover:bg-[#019BA5] transition"
            >
              Применить
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8">
        {/* Сайдбар категорий */}
        <aside className="space-y-1">
          <button
            onClick={() => handleCategoryClick(undefined)}
            className={`w-full text-left block px-4 py-2.5 rounded-xl font-federo text-base transition ${
              !currentCategory
                ? 'bg-[#01A9B4]/10 text-[#01A9B4] font-semibold'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Все товары
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => handleCategoryClick(c.id)}
              className={`w-full text-left block px-4 py-2.5 rounded-xl font-federo text-base transition ${
                currentCategory === c.id
                  ? 'bg-[#01A9B4]/10 text-[#01A9B4] font-semibold'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {c.name}
            </button>
          ))}
        </aside>

        {/* Сетка товаров */}
        <div>
          {products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-400">
              <p className="text-lg">Товары не найдены</p>
              <p className="text-sm mt-1">
                Попробуйте изменить параметры фильтров
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-400 mb-4">
                {products.length}{' '}
                {products.length === 1
                  ? 'товар'
                  : products.length < 5
                    ? 'товара'
                    : 'товаров'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 font-federo">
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
        </div>
      </div>
    </div>
  );
}
