import { apiClient } from "@/lib/apiClient";

export const jobService = {
  getAllJobs(params = {}) {
    return apiClient.get("/cong-viec", params);
  },

  getJobById(id) {
    return apiClient.get(`/cong-viec/${id}`);
  },

  getJobsBySeller() {
    return apiClient.get("/cong-viec/lay-danh-sach-cong-viec-theo-chi-tiet-loai");
  },

  createJob(payload) {
    return apiClient.post("/cong-viec", payload);
  },

  updateJob(id, payload) {
    return apiClient.put(`/cong-viec/${id}`, payload);
  },

  deleteJob(id) {
    return apiClient.delete(`/cong-viec/${id}`);
  },
};