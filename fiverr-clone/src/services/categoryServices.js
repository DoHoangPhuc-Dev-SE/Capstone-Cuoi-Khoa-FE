import { apiClient } from "@/lib/apiClient";

export const categoryService = {
  getAllCategories() {
    return apiClient.get("/loai-cong-viec");
  },

  getAllCategoryDetails() {
    return apiClient.get("/chi-tiet-loai-cong-viec");
  },
};