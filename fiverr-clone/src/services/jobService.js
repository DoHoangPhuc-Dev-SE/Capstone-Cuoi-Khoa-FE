
import api from "./api";

export const jobService = {
  // Lấy danh sách công việc
  getAllJobs(params = {}) {
    return api.get("/api/cong-viec", {
      params,
    });
  },

  // Lấy thông tin chi tiết công việc
  getJobDetail(id) {
    return api.get(`/api/cong-viec/lay-cong-viec-chi-tiet/${id}`);
  },
};
