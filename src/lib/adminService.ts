import { api } from './api';
import type { Order, OrderStatus } from './orderService';
import type { ApiProduct, ApiCategory, ApiBrand, PageResponse } from './catalogService';

export interface AdminStats {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
}

export interface ProductCreatePayload {
  name: string;
  slug: string;
  description?: string;
  categoryId: string;
  brandId?: string;
  price: number;
  discountPrice?: number;
  sku?: string;
  badge?: string;
  imageUrls?: string[];
  primaryImageUrl?: string;
  attributes?: Record<string, string>;
  stockQuantity: number;
}

export async function fetchAdminStats(): Promise<AdminStats> {
  const { data } = await api.get<AdminStats>('/api/v1/admin/stats');
  return data;
}

export async function fetchAdminOrders(): Promise<Order[]> {
  const { data } = await api.get<Order[]>('/api/v1/admin/orders');
  return data;
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  const { data } = await api.patch<Order>(`/api/v1/admin/orders/${id}/status`, null, {
    params: { status },
  });
  return data;
}

export async function fetchAdminProducts(page = 0, size = 20): Promise<PageResponse<ApiProduct>> {
  const { data } = await api.get<PageResponse<ApiProduct>>('/api/v1/products', {
    params: { page, size, sort: 'newest' },
  });
  return data;
}

export async function createProduct(payload: ProductCreatePayload): Promise<ApiProduct> {
  const { data } = await api.post<ApiProduct>('/api/v1/admin/products', payload);
  return data;
}

export async function updateProduct(id: string, payload: Partial<ProductCreatePayload>): Promise<ApiProduct> {
  const { data } = await api.put<ApiProduct>(`/api/v1/admin/products/${id}`, payload);
  return data;
}

export async function deleteProduct(id: string): Promise<void> {
  await api.delete(`/api/v1/admin/products/${id}`);
}
