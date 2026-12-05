
import api from "./api";

export const categoryService = {
  // Lấy danh sách danh mục lớn
  getAllCategories() {
    return api.get("/api/loai-cong-viec");
  },

  // Lấy danh sách nhóm danh mục và danh mục chi tiết
  getAllCategoryDetails() {
    return api.get("/api/chi-tiet-loai-cong-viec");
  },
};
