import api from "@/lib/api";
import { Product, ProductFilters, ProductsResult } from "@/types";

interface ApiProductsResponse {
  data: ProductsResult;
  message: string;
}

interface ApiProductResponse {
  data: { product: Product };
  message: string;
}

export const productsService = {
  getAll: async (filters?: ProductFilters): Promise<ProductsResult> => {
    const params = new URLSearchParams();
    if (filters?.category_id) params.append("category_id", String(filters.category_id));
    if (filters?.search) params.append("search", filters.search);
    if (filters?.page) params.append("page", String(filters.page));
    if (filters?.limit) params.append("limit", String(filters.limit));
    const query = params.toString();
    const { data } = await api.get<ApiProductsResponse>(`/products${query ? `?${query}` : ""}`);
    return data.data;
  },

  getById: async (id: number): Promise<Product> => {
    const { data } = await api.get<ApiProductResponse>(`/products/${id}`);
    return data.data.product;
  },
};
