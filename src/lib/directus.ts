const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://localhost:8055';

export interface ProductsFilter {
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: 'price_asc' | 'price_desc' | 'name_asc' | 'name_desc' | 'newest';
}

export async function getProducts(params?: ProductsFilter | number) {
  // backward compat: if number passed, treat as categoryId
  const filter: ProductsFilter =
    typeof params === 'number' ? { categoryId: params } : params ?? {};

  const fields = [
    'id',
    'name',
    'price',
    'image',
    'category_id',
    'description',
    'remains',
    'is_available',
    'created_at',
  ].join(',');

  const conditions: any[] = [{ is_available: { _eq: true } }];

  if (filter.categoryId) {
    conditions.push({ category_id: { _eq: filter.categoryId } });
  }
  if (filter.minPrice !== undefined) {
    conditions.push({ price: { _gte: filter.minPrice } });
  }
  if (filter.maxPrice !== undefined) {
    conditions.push({ price: { _lte: filter.maxPrice } });
  }
  if (filter.search) {
    conditions.push({
      _or: [
        { name: { _icontains: filter.search } },
        { description: { _icontains: filter.search } },
      ],
    });
  }

  const directusFilter =
    conditions.length === 1 ? conditions[0] : { _and: conditions };

  let sort = '-created_at';
  switch (filter.sort) {
    case 'price_asc':
      sort = 'price';
      break;
    case 'price_desc':
      sort = '-price';
      break;
    case 'name_asc':
      sort = 'name';
      break;
    case 'name_desc':
      sort = '-name';
      break;
    case 'newest':
      sort = '-created_at';
      break;
  }

  const url = `${DIRECTUS_URL}/items/Products?fields=${encodeURIComponent(
    fields
  )}&filter=${encodeURIComponent(
    JSON.stringify(directusFilter)
  )}&sort=${sort}&limit=100`;

  const res = await fetch(url, { cache: 'no-store' });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch products: ${text}`);
  }

  const json = await res.json();
  return json.data;
}

export async function getCategories() {
  const res = await fetch(`${DIRECTUS_URL}/items/Category?limit=100`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch categories: ${text}`);
  }
  const json = await res.json();
  return json.data;
}

export function getImageUrl(fileId: string | null | undefined) {
  if (!fileId) return null;
  return `${DIRECTUS_URL}/assets/${fileId}`;
}

export async function getRelatedProducts(categoryId: number, excludeId: number, limit = 4) {
  const filter = {
    _and: [
      { is_available: { _eq: true } },
      { category_id: { _eq: categoryId } },
      { id: { _neq: excludeId } },
    ],
  };

  const fields = ['id', 'name', 'price', 'image'].join(',');

  const url = `${DIRECTUS_URL}/items/Products?fields=${encodeURIComponent(fields)}&filter=${encodeURIComponent(JSON.stringify(filter))}&limit=${limit}`;

  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) return [];
  const json = await res.json();
  return json.data as { id: number; name: string; price: number; image?: string | null }[];
}

export async function getProductById(id: number) {
  const fields = [
    'id',
    'name',
    'price',
    'image',
    'category_id',
    'description',
    'remains',
    'is_available',
  ].join(',');

  const res = await fetch(
    `${DIRECTUS_URL}/items/Products/${id}?fields=${encodeURIComponent(fields)}`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch product: ${text}`);
  }

  const json = await res.json();
  return json.data;
}
