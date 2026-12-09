import { apiClient } from "@/lib/apiClient";

function extractList(response) {
  const payload = response?.content ?? response?.data ?? response;
  return Array.isArray(payload) ? payload : [];
}

function formatDate(dateValue) {
  if (!dateValue) return "Chưa cập nhật";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return String(dateValue);
  return date.toLocaleDateString("vi-VN");
}

export function normalizeOrder(rawOrder) {
  const job = rawOrder?.congViec || {};
  const isCompleted = Boolean(rawOrder?.hoanThanh);

  return {
    id: String(rawOrder?.id ?? ""),
    rawId: Number(rawOrder?.id ?? 0),
    jobId: Number(rawOrder?.maCongViec ?? job?.id ?? 0),
    renterId: Number(rawOrder?.maNguoiThue ?? 0),
    serviceName:
      job?.tenCongViec ||
      rawOrder?.tenCongViec ||
      `Dịch vụ #${rawOrder?.maCongViec ?? rawOrder?.id ?? ""}`,
    clientName:
      rawOrder?.tenNguoiThue ||
      (rawOrder?.maNguoiThue ? `Khách hàng #${rawOrder.maNguoiThue}` : "Khách hàng"),
    status: isCompleted ? "COMPLETED" : "IN_PROGRESS",
    hoanThanh: isCompleted,
    dueDate: formatDate(rawOrder?.ngayThue),
    price: Number(job?.giaTien ?? rawOrder?.giaTien ?? 0),
    image: job?.hinhAnh || "",
    shortDesc: job?.moTaNgan || job?.moTa || "",
  };
}

export const orderService = {
  async getMyOrders(userId) {
    try {
      const res = await apiClient.get("/thue-cong-viec/lay-danh-sach-da-thue");
      return extractList(res).map(normalizeOrder);
    } catch {
      const resAll = await apiClient.get("/thue-cong-viec");
      const allOrders = extractList(resAll);
      const filtered = userId
        ? allOrders.filter(
            (item) => Number(item?.maNguoiThue) === Number(userId)
          )
        : allOrders;
      return filtered.map(normalizeOrder);
    }
  },

  async getOrderById(orderId, userId) {
    try {
      const res = await apiClient.get(`/thue-cong-viec/${orderId}`);
      const detail = res?.content ?? res?.data ?? res;
      if (detail && typeof detail === "object" && !Array.isArray(detail)) {
        return normalizeOrder(detail);
      }
    } catch {
      // Fallback tìm từ danh sách đơn nếu endpoint chi tiết bị giới hạn
    }

    const list = await this.getMyOrders(userId);
    return list.find((item) => String(item.id) === String(orderId)) || null;
  },

  completeOrder(orderId) {
    return apiClient.post(`/thue-cong-viec/hoan-thanh-cong-viec/${orderId}`);
  },
};