import { api } from './api';
import type { CartState, CartItem } from '@/store/cartSlice';

interface ApiCartItem {
  productId: string;
  name: string;
  imageUrl: string | null;
  price: number;
  discountPrice: number | null;
  quantity: number;
  subtotal: number;
}

interface ApiCartResponse {
  items: ApiCartItem[];
  totalItems: number;
  total: number;
}

function toReduxCart(res: ApiCartResponse): CartState {
  const items: CartItem[] = res.items.map((i) => ({
    productId: i.productId,
    name: i.name,
    imageUrl: i.imageUrl ?? undefined,
    price: i.price,
    discountPrice: i.discountPrice ?? undefined,
    quantity: i.quantity,
  }));
  return { items, discountAmount: 0, total: res.total };
}

export async function fetchCartApi(): Promise<CartState> {
  const { data } = await api.get<ApiCartResponse>('/api/v1/cart');
  return toReduxCart(data);
}

export async function addToCartApi(productId: string, quantity: number): Promise<CartState> {
  const { data } = await api.post<ApiCartResponse>('/api/v1/cart/items', { productId, quantity });
  return toReduxCart(data);
}

export async function updateCartItemApi(productId: string, quantity: number): Promise<CartState> {
  const { data } = await api.put<ApiCartResponse>(`/api/v1/cart/items/${productId}`, { quantity });
  return toReduxCart(data);
}

export async function removeCartItemApi(productId: string): Promise<CartState> {
  const { data } = await api.delete<ApiCartResponse>(`/api/v1/cart/items/${productId}`);
  return toReduxCart(data);
}

export async function clearCartApi(): Promise<void> {
  await api.delete('/api/v1/cart');
}
