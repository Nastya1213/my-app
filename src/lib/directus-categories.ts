// lib/directus-categories.ts
const DIRECTUS_URL =
  process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://localhost:8055';

export async function getCategories() {
  const res = await fetch(
    `${DIRECTUS_URL}/items/Category?fields=id,name&sort=name`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch categories');
  }

  const json = await res.json();
  return json.data;
}
