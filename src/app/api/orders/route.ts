// src/app/api/orders/route.ts
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { createOrder } from '@/lib/directus-orders';

export async function POST(req: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();

  try {
    const order = await createOrder({
      user: session.user.id,
      status: 'new',
      delivery_type: body.deliveryType,
      delivery_address: body.address || null,
      delivery_date: body.date,
      delivery_time: body.time,

      recipient_type: body.recipientType,
      recipient_name:
        body.recipientType === 'other'
          ? body.recipientName
          : session.user.name,

      recipient_phone:
        body.recipientType === 'other'
          ? body.recipientPhone
          : body.buyerPhone,

      comment: body.comment || null,
      total_price: body.totalPrice,

      items: body.items.map((i: any) => ({
        product_id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
    });

    return NextResponse.json(order);
  } catch (e) {
    return NextResponse.json(
      { error: 'Ошибка создания заказа' },
      { status: 500 }
    );
  }
}
