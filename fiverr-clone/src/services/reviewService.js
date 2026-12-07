
import api from "./api";

export const reviewService = {
  // Lấy tất cả bình luận
  getAllReviews() {
    return api.get("/api/binh-luan");
  },

  // Lấy bình luận theo ID công việc
  getReviewsByJob(jobId) {
    return api.get(
      `/api/binh-luan/lay-binh-luan-theo-cong-viec/${jobId}`
    );
  },

  // Thêm bình luận
  createReview(payload) {
    return api.post("/api/binh-luan", payload);
  },
};
