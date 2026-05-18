import { api } from './api';

/* ─── Типы, которые приходят с бека ─────────────────────────── */

export interface ApiProduct {
  id: string;
  name: string;
  slug: string;
  brandName: string | null;
  categorySlug: string;
  price: number;
  discountPrice: number | null;
  primaryImageUrl: string | null;
  badge: string | null;
  inStock: boolean;
  stockQuantity: number;
}

export interface ApiProductDetail extends ApiProduct {
  description: string | null;
  brand: { id: string; name: string; slug: string; logoUrl: string | null } | null;
  category: { id: string; name: string; slug: string };
  sku: string | null;
  imageUrls: string[];
  attributes: Record<string, string>;
  metaTitle: string | null;
  metaDescription: string | null;
}

export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  sortOrder: number;
  children: ApiCategory[];
}

export interface ApiBrand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export interface ProductSearchParams {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  q?: string;
  sort?: string;
  page?: number;
  size?: number;
}

/* ─── API функции ────────────────────────────────────────────── */

export async function fetchProducts(params: ProductSearchParams): Promise<PageResponse<ApiProduct>> {
  const { data } = await api.get<PageResponse<ApiProduct>>('/api/v1/products', { params });
  return data;
}

export async function fetchProductBySlug(slug: string): Promise<ApiProductDetail> {
  const { data } = await api.get<ApiProductDetail>(`/api/v1/products/${slug}`);
  return data;
}

export async function fetchProductsByBadge(badge: string, limit = 10): Promise<ApiProduct[]> {
  const { data } = await api.get<ApiProduct[]>(`/api/v1/products/badge/${badge}`, {
    params: { limit },
  });
  return data;
}

export async function fetchCategories(): Promise<ApiCategory[]> {
  const { data } = await api.get<ApiCategory[]>('/api/v1/categories');
  return data;
}

export async function fetchCategoryBySlug(slug: string): Promise<ApiCategory> {
  const { data } = await api.get<ApiCategory>(`/api/v1/categories/${slug}`);
  return data;
}

export async function fetchBrands(): Promise<ApiBrand[]> {
  const { data } = await api.get<ApiBrand[]>('/api/v1/brands');
  return data;
}
