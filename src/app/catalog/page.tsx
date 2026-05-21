import { Suspense } from 'react';
import { getProducts, getCategories, type ProductsFilter } from '@/lib/directus';
import Header from '@/components/Header/Header';
import CatalogClient from './CatalogClient';
import Footer from '@/components/Footer';

interface SearchParams {
  category?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  search?: string;
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const categoryId = params.category ? Number(params.category) : undefined;
  const sort = params.sort as ProductsFilter['sort'] | undefined;
  const minPrice = params.minPrice ? Number(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
  const search = params.search || undefined;

  const [products, categories] = await Promise.all([
    getProducts({ categoryId, sort, minPrice, maxPrice, search }),
    getCategories(),
  ]);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Suspense>
        <CatalogClient
          products={products}
          categories={categories}
          currentCategory={categoryId}
          currentSort={sort}
          currentMinPrice={minPrice}
          currentMaxPrice={maxPrice}
          currentSearch={search}
        />
      </Suspense>
      <Footer />
    </div>
  );
}
