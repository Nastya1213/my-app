// src/types/Order.ts
export interface OrderItem {
  product_id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface CreateOrderPayload {
  customer_name: string;
  phone: string;
  email?: string;
  address: string;
  items: OrderItem[];
  total_price: number;
}
