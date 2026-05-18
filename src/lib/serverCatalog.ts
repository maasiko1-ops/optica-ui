import type { ApiProduct, ApiProductDetail, ApiCategory, ApiBrand, PageResponse } from './catalogService';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

async function get<T>(path: string, params?: Record<string, string | number>): Promise<T> {
  const url = new URL(`${BASE}${path}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));
  }
  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json() as Promise<T>;
}

export async function fetchProductsByBadgeServer(badge: string, limit = 10): Promise<ApiProduct[]> {
  return get<ApiProduct[]>(`/api/v1/products/badge/${badge}`, { limit });
}

export async function fetchProductsServer(
  params: Record<string, string | number> = {}
): Promise<PageResponse<ApiProduct>> {
  return get<PageResponse<ApiProduct>>('/api/v1/products', params);
}

export async function fetchCategoriesServer(): Promise<ApiCategory[]> {
  return get<ApiCategory[]>('/api/v1/categories');
}

export async function fetchBrandsServer(): Promise<ApiBrand[]> {
  return get<ApiBrand[]>('/api/v1/brands');
}

export async function fetchProductBySlugServer(slug: string): Promise<ApiProductDetail> {
  return get<ApiProductDetail>(`/api/v1/products/${slug}`);
}
