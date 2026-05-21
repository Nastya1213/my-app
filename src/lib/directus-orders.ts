const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL!;
const DIRECTUS_TOKEN = process.env.DIRECTUS_TOKEN!;

// Тип для позиции заказа
export interface OrderItem {
  id?: number;
  product_id: number;
  name: string;
  price: number;
  quantity: number;
  order?: number;
  image?: string | null; // URL картинки
}

// Тип для продукта
interface Product {
  id: number;
  name: string;
  price: string;
  image?: string | null;
}

// Тип для заказа
export interface Order {
  id: number;
  user: string;
  status: string;
  delivery_type: string;
  delivery_address?: string | null;
  delivery_date: string;
  delivery_time: string;
  recipient_type: string;
  recipient_name?: string | null;
  recipient_phone?: string | null;
  comment?: string | null;
  total_price: string;
  created_at?: string | null;
  items: OrderItem[];
}

// Создание заказа
export interface CreateOrderData {
  user: string;
  status: string;
  delivery_type: 'pickup' | 'delivery';
  delivery_address?: string;
  delivery_date: string;
  delivery_time: string;
  recipient_type: 'self' | 'other';
  recipient_name?: string;
  recipient_phone?: string;
  comment?: string;
  total_price: number;
  items: OrderItem[];
}

export async function createOrder(data: CreateOrderData) {
  try {
    // Создаём заказ
    const resOrder = await fetch(`${DIRECTUS_URL}/items/Orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Token ${DIRECTUS_TOKEN}`,
      },
      body: JSON.stringify({
        user: data.user,
        status: data.status,
        delivery_type: data.delivery_type,
        delivery_address: data.delivery_address || undefined,
        delivery_date: data.delivery_date,
        delivery_time: data.delivery_time,
        recipient_type: data.recipient_type,
        recipient_name: data.recipient_type === 'other' ? data.recipient_name : undefined,
        recipient_phone: data.recipient_type === 'other' ? data.recipient_phone : undefined,
        comment: data.comment || undefined,
        total_price: data.total_price,
      }),
    });

    if (!resOrder.ok) {
      const error = await resOrder.text();
      throw new Error(`Ошибка создания заказа: ${error}`);
    }

    const orderData = await resOrder.json();
    const orderId = orderData.data.id;

    // Добавляем позиции заказа
    await Promise.all(
      data.items.map(async (item) => {
        const resItem = await fetch(`${DIRECTUS_URL}/items/Order_items`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Token ${DIRECTUS_TOKEN}`,
          },
          body: JSON.stringify({
            order: orderId,
            product_id: item.product_id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          }),
        });

        if (!resItem.ok) {
          const error = await resItem.text();
          throw new Error(`Ошибка добавления товара "${item.name}" в заказ: ${error}`);
        }
      })
    );

    return orderData.data;
  } catch (err: any) {
    console.error(err);
    throw new Error(err.message || 'Не удалось создать заказ');
  }
}



export async function getProducts(categoryId?: number) {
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

  let filter: any = { is_available: { _eq: true } };
  if (categoryId) {
    filter = {
      _and: [
        { is_available: { _eq: true } },
        { category_id: { _eq: categoryId } },
      ],
    };
  }

  const url = `${DIRECTUS_URL}/items/Products?fields=${encodeURIComponent(
    fields
  )}&filter=${encodeURIComponent(JSON.stringify(filter))}&limit=100`;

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



export function getImageUrl(fileId: string | null | undefined) {
  if (!fileId) return null;
  // Если image — это объект, возьми id, иначе предполагаем, что это строка
  const id = typeof fileId === 'string' ? fileId : (fileId as any)?.id;
  if (!id) return null;
  return `${DIRECTUS_URL}/assets/${id}`;
}


// Получение заказов пользователя с товарами и картинками
export async function getOrdersByUser(userId: string): Promise<Order[]> {
  // 1️⃣ Получаем заказы пользователя
  const resOrders = await fetch(
    `${DIRECTUS_URL}/items/Orders?filter=${encodeURIComponent(
      JSON.stringify({ user: { _eq: userId } })
    )}`,
    {
      headers: { Authorization: `Token ${DIRECTUS_TOKEN}` },
      cache: 'no-store',
    }
  );

  if (!resOrders.ok) {
    const text = await resOrders.text();
    throw new Error(`Failed to fetch orders: ${text}`);
  }

  const ordersData = await resOrders.json();
  const orders: Order[] = ordersData.data.map((o: any) => ({ ...o, items: [] }));

  if (!orders.length) return [];

  // 2️⃣ Получаем все позиции заказов
  const resItems = await fetch(`${DIRECTUS_URL}/items/Order_items`, {
    headers: { Authorization: `Token ${DIRECTUS_TOKEN}` },
    cache: 'no-store',
  });

  if (!resItems.ok) {
    const text = await resItems.text();
    throw new Error(`Failed to fetch order items: ${text}`);
  }

  const itemsData = await resItems.json();
  const items: OrderItem[] = itemsData.data;

  if (!items.length) return orders;

  // 3️⃣ Получаем данные товаров по product_id
  const productIds = Array.from(new Set(items.map((i) => i.product_id)));
  const resProducts = await fetch(
    `${DIRECTUS_URL}/items/Products?filter=${encodeURIComponent(
      JSON.stringify({ id: { _in: productIds } })
    )}`,
    {
      headers: { Authorization: `Token ${DIRECTUS_TOKEN}` },
      cache: 'no-store',
    }
  );

  if (!resProducts.ok) {
    const text = await resProducts.text();
    throw new Error(`Failed to fetch products: ${text}`);
  }

  const productsData = await resProducts.json();
  const productsMap: Map<number, Product> = new Map(
    productsData.data.map((p: any) => [
      p.id,
      {
        ...p,
        image: getImageUrl(p.image),
      },
    ])
  );

  // 4️⃣ Вкладываем items в заказы и добавляем image
  const ordersWithItems: Order[] = orders.map((order) => ({
    ...order,
    items: items
      .filter((item) => item.order === order.id)
      .map((item) => {
        const product = productsMap.get(item.product_id);
        return {
          ...item,
          image: product?.image || null,
        };
      }),
  }));

  return ordersWithItems; // ✅ добавлен return
}
