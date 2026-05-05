import api from "@/lib/api";
import { ReviewsResult } from "@/types";

interface ApiReviewsResponse {
  data: ReviewsResult;
  message: string;
}

export const reviewsService = {
  getByProduct: async (productId: number): Promise<ReviewsResult> => {
    const { data } = await api.get<ApiReviewsResponse>(`/reviews?product_id=${productId}`);
    return data.data;
  },

  create: async (payload: { rating: number; comment: string; product_id: number }): Promise<void> => {
    await api.post("/reviews", payload);
  },
};
