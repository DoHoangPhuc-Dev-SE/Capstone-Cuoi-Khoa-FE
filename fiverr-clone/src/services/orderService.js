import { apiClient } from "@/lib/apiClient";

export const orderService = {
  getAllOrders(params = {}) {
    return apiClient.get("/thue-cong-viec", params);
  },

  getOrderById(id) {
    return apiClient.get(`/thue-cong-viec/${id}`);
  },

  getOrdersByUser() {
    return apiClient.get("/thue-cong-viec/lay-danh-sach-da-thue");
  },

  createOrder(payload) {
    return apiClient.post("/thue-cong-viec", payload);
  },

  completeOrder(orderId) {
    return apiClient.post(`/thue-cong-viec/hoan-thanh-cong-viec/${orderId}`);
  },

  deleteOrder(orderId) {
    return apiClient.delete(`/thue-cong-viec/${orderId}`);
  },
};