// src/lib/directus-address.ts
const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL!;
const DIRECTUS_TOKEN = process.env.DIRECTUS_TOKEN!;

const headers = {
  'Content-Type': 'application/json',
  Authorization: `Token ${DIRECTUS_TOKEN}`,
};

export async function getUserAddresses(userId: number) {
  const res = await fetch(
    `${DIRECTUS_URL}/items/User_Addresses?filter=${encodeURIComponent(
      JSON.stringify({ user: { _eq: userId } })
    )}`,
    { headers, cache: 'no-store' }
  );

  if (!res.ok) throw new Error('Не удалось получить адреса');

  const json = await res.json();
  return json.data;
}

export async function createUserAddress(userId: number, data: any) {
  const res = await fetch(`${DIRECTUS_URL}/items/User_Addresses`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ user: userId, ...data }),
  });

  if (!res.ok) throw new Error('Ошибка добавления адреса');

  return (await res.json()).data;
}

export async function updateUserAddress(id: number, data: any) {
  const res = await fetch(`${DIRECTUS_URL}/items/User_Addresses/${id}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error('Ошибка обновления адреса');
}

export async function deleteUserAddress(id: number) {
  const res = await fetch(`${DIRECTUS_URL}/items/User_Addresses/${id}`, {
    method: 'DELETE',
    headers,
  });

  if (!res.ok) throw new Error('Ошибка удаления адреса');
}
