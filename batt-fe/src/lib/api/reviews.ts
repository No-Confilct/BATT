import apiClient from "../axios";
import type { ReviewPage } from "../../types/ReviewPage";

interface FetchReviewsParams {
  memberId: number;
  page: number;
  size: number;
}

export const fetchReviews = async ({
  memberId,
  page,
  size,
}: FetchReviewsParams): Promise<ReviewPage> => {
  const { data } = await apiClient.get(
    `/api/v1/reviews?memberId=${memberId}&page=${page}&size=${size}`
  );
  return data;
}; 