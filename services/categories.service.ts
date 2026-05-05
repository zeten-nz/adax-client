import api from "@/lib/api";
import { Category } from "@/types";

interface ApiCategoriesResponse {
  data: { categories: Category[] };
  message: string;
}

export const categoriesService = {
  getAll: async (): Promise<Category[]> => {
    const { data } = await api.get<ApiCategoriesResponse>("/categories");
    return data.data.categories;
  },
};
