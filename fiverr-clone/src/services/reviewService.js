import { apiClient } from "@/lib/apiClient";

export const reviewService = {
  getAllReviews() {
    return apiClient.get("/binh-luan");
  },

  getReviewsByJob(jobId) {
    return apiClient.get(`/binh-luan/lay-binh-luan-theo-cong-viec/${jobId}`);
  },

  createReview(payload) {
    return apiClient.post("/binh-luan", payload);
  },
};