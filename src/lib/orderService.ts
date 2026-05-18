import { api } from './api';

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  discountPrice: number | null;
  quantity: number;
  subtotal: number;
}

export interface Order {
  id: string;
  status: OrderStatus;
  deliveryMethod: string;
  paymentMethod: string;
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  street: string;
  building: string;
  apartment: string | null;
  zipCode: string | null;
  comment: string | null;
  total: number;
  items: OrderItem[];
  createdAt: string;
}

export interface CreateOrderPayload {
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  street: string;
  building: string;
  apartment?: string;
  zipCode?: string;
  comment?: string;
  deliveryMethod: 'COURIER' | 'PICKUP';
  paymentMethod: 'CARD_ONLINE' | 'CASH_ON_DELIVERY';
}

export async function createOrder(payload: CreateOrderPayload): Promise<Order> {
  const { data } = await api.post<Order>('/api/v1/orders', payload);
  return data;
}

export async function fetchMyOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>('/api/v1/orders');
  return data;
}

export async function fetchOrderById(id: string): Promise<Order> {
  const { data } = await api.get<Order>(`/api/v1/orders/${id}`);
  return data;
}
