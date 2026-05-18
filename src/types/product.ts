export interface ProductImage {
  id: string;
  url: string;
  isPrimary: boolean;
}

export interface ProductAttribute {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  discountPrice?: number;
  sku: string;
  inStock: boolean;
  stockQuantity: number;
  images: ProductImage[];
  attributes: ProductAttribute[];
  category: { id: string; name: string; slug: string };
  brand?: { id: string; name: string; slug: string };
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isHit?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  children?: Category[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
}

export interface ProductFilter {
  categorySlug?: string;
  brandSlugs?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: 'popularity' | 'price_asc' | 'price_desc' | 'newest' | 'rating';
  page?: number;
  size?: number;
}

export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}
