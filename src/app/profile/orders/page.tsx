// src/app/profile/orders/page.tsx
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Header from '@/components/Header/Header';
import OrdersView from '@/components/Profile/OrdersView';
import { getOrdersByUser } from '@/lib/directus-orders';

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user?.id) redirect('/login');

  const orders = await getOrdersByUser(Number(session.user.id));

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-5xl mx-auto px-6 py-10">
        <OrdersView orders={orders} />
      </div>
    </div>
  );
}
