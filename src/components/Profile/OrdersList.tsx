interface OrdersListProps {
  orders: any[];
}

export default function OrdersList({ orders }: OrdersListProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Мои заказы</h2>

      {orders.length === 0 && (
        <p className="text-gray-500">У вас пока нет заказов</p>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <div className="font-medium">
                Заказ №{order.id}
              </div>
              <div className="text-sm text-gray-500">
                {order.delivery_type === 'pickup'
                  ? 'Самовывоз'
                  : 'Доставка'}
              </div>
              <div className="text-sm text-gray-400">
                {order.created_at
                  ? new Date(order.created_at).toLocaleDateString()
                  : ''}
              </div>
            </div>

            <div className="text-right">
              <div className="font-semibold">
                {order.total_price} ₽
              </div>
              <div className="text-sm text-gray-500">
                {order.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
