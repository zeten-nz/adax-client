import api from "@/lib/api";
import { Category, CreateCategoryPayload, CreateProductPayload, Product } from "@/types";

export const adminService = {
  createProduct: async (payload: CreateProductPayload): Promise<Product> => {
    const { data } = await api.post<{ data: { product: Product } }>("/admin/products", payload);
    return data.data.product;
  },

  updateProduct: async (id: number, payload: Partial<CreateProductPayload>): Promise<Product> => {
    const { data } = await api.put<{ data: { product: Product } }>(`/admin/products/${id}`, payload);
    return data.data.product;
  },

  deleteProduct: async (id: number): Promise<void> => {
    await api.delete(`/admin/products/${id}`);
  },

  createCategory: async (payload: CreateCategoryPayload): Promise<Category> => {
    const { data } = await api.post<{ data: { category: Category } }>("/admin/categories", payload);
    return data.data.category;
  },
};
