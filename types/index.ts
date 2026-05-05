// ── Auth ──────────────────────────────────────────────────────────────────────

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface RegisterPayload {
  full_name: string;
  phone: string;
  birth_year?: number;
  region?: string;
}

export interface LoginPayload {
  phone: string;
}

export interface VerifyPayload {
  phone: string;
  code: string;
}

// ── User ──────────────────────────────────────────────────────────────────────

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  full_name: string;
  phone: string;
  birth_year?: number;
  region?: string;
  role: UserRole;
  created_at: string;
}

// ── Category ──────────────────────────────────────────────────────────────────

export interface Category {
  id: number;
  /** Localized name returned by API (already a string after LanguageInterceptor) */
  name: string;
}

// ── Product ───────────────────────────────────────────────────────────────────

export interface ProductCategory {
  id: number;
  name: string;
}

export interface Product {
  id: number;
  name: string;
  description: string | null;
  attributes: Record<string, any> | null;
  created_at: string;
  category: ProductCategory | null;
  avg_rating?: number | null;
}

export interface ProductsResult {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface ProductFilters {
  category_id?: number;
  search?: string;
  page?: number;
  limit?: number;
}

// ── Service ───────────────────────────────────────────────────────────────────

export interface ServiceLocation {
  id: number;
  name: string;
  lat: number;
  lng: number;
  region: string | null;
  phone: string | null;
}

// ── Review ────────────────────────────────────────────────────────────────────

export interface Review {
  id: string;
  rating: number;
  comment: string;
  user: User;
  product_id: number;
  created_at: string;
}

export interface ReviewsResult {
  reviews: Review[];
  avg_rating: number | null;
  total: number;
}

// ── Admin DTOs ────────────────────────────────────────────────────────────────

export interface CreateProductPayload {
  name: Record<string, string>;
  description?: Record<string, string>;
  attributes?: Record<string, any>;
  category_id?: number;
}

export interface CreateCategoryPayload {
  name: Record<string, string>;
}
