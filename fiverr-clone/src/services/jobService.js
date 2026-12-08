import { apiClient } from "@/lib/apiClient";

export const jobService = {
  getAllJobs(params = {}) {
    return apiClient.get("/cong-viec", params);
  },

  getJobDetail(id) {
    return apiClient.get(`/cong-viec/lay-cong-viec-chi-tiet/${id}`);
  },
};