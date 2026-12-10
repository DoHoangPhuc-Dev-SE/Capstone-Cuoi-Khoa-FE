
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getStoredUser } from "@/lib/authStorage";
import { orderService } from "@/services/orderService";

const STATUS_LABELS = {
  ALL: "Tất cả",
  IN_PROGRESS: "Đang làm",
  COMPLETED: "Hoàn thành",
};

const STATUS_STYLES = {
  IN_PROGRESS: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
};

// Chuẩn hóa dữ liệu người dùng từ các cấu trúc lưu trữ khác nhau.
function extractUser(rawUser) {
  if (!rawUser || typeof rawUser !== "object") return null;
  return rawUser.content?.user || rawUser.user || rawUser.content || rawUser;
}

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isUnauthenticated, setIsUnauthenticated] = useState(false);
  const [completingId, setCompletingId] = useState("");

  const fetchOrders = useCallback(async () => {
    const user = extractUser(getStoredUser());
    const userId = Number(user?.id ?? user?._id);

    // Kiểm tra thông tin đăng nhập trước khi gọi API lấy đơn hàng.
    if (!user || !Number.isFinite(userId) || userId <= 0) {
      setIsUnauthenticated(true);
      setOrders([]);
      setLoading(false);
      return;
    }

    try {
      setIsUnauthenticated(false);
      setError("");
      setLoading(true);
      const data = await orderService.getMyOrders(userId);
      setOrders(data);
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.content ||
          err?.message ||
          "Không thể tải danh sách đơn hàng."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleCompleteOrder = async (orderId) => {
    try {
      setCompletingId(orderId);
      setError("");
      await orderService.completeOrder(orderId);

      // Cập nhật trạng thái đơn hàng trong danh sách sau khi API thành công.
      setOrders((prev) =>
        prev.map((item) =>
          item.id === orderId
            ? { ...item, status: "COMPLETED", hoanThanh: true }
            : item
        )
      );
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.content ||
          err?.message ||
          "Không thể cập nhật trạng thái đơn hàng."
      );
    } finally {
      setCompletingId("");
    }
  };

  // Lọc đơn hàng theo trạng thái đã chọn và chỉ tính toán lại khi dữ liệu thay đổi.
  const filteredOrders = useMemo(() => {
    if (selectedStatus === "ALL") return orders;
    return orders.filter((order) => order.status === selectedStatus);
  }, [orders, selectedStatus]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Quản lý đơn hàng
          </h1>
          <p className="mt-2 text-gray-500">
            Theo dõi và quản lý các đơn hàng dịch vụ của bạn.
          </p>
        </div>

        {isUnauthenticated ? (
          <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <p className="text-base font-medium text-gray-800">
              Vui lòng đăng nhập để xem danh sách đơn hàng của bạn.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              Đi tới đăng nhập
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              {Object.entries(STATUS_LABELS).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedStatus(key)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    selectedStatus === key
                      ? "bg-green-600 text-white shadow-sm"
                      : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {error && (
              <div className="mb-4 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={fetchOrders}
                  className="font-semibold underline"
                >
                  Thử lại
                </button>
              </div>
            )}

            <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full min-w-[900px] text-left">
                <thead>
                  <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                    <th className="px-5 py-4">Mã đơn</th>
                    <th className="px-5 py-4">Dịch vụ</th>
                    <th className="px-5 py-4">Khách hàng</th>
                    <th className="px-5 py-4">Ngày thuê</th>
                    <th className="px-5 py-4">Giá</th>
                    <th className="px-5 py-4">Trạng thái</th>
                    <th className="px-5 py-4">Thao tác</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center text-gray-500"
                      >
                        Đang tải danh sách đơn hàng...
                      </td>
                    </tr>
                  ) : filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="transition hover:bg-gray-50"
                      >
                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                          #{order.id}
                        </td>

                        <td className="max-w-xs px-5 py-4">
                          <p className="font-medium text-gray-800">
                            {order.serviceName}
                          </p>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          {order.clientName}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          {order.dueDate}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 font-semibold text-green-700">
                          ${order.price}
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              STATUS_STYLES[order.status] ||
                              "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {STATUS_LABELS[order.status] || order.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4">
                          <div className="flex items-center gap-3">
                            <Link
                              href={`/orders/${order.id}`}
                              className="font-medium text-blue-600 transition hover:text-blue-800 hover:underline"
                            >
                              Xem chi tiết
                            </Link>

                            {!order.hoanThanh && (
                              <button
                                type="button"
                                disabled={completingId === order.id}
                                onClick={() => handleCompleteOrder(order.id)}
                                className="rounded-md bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700 transition hover:bg-green-100 disabled:opacity-50"
                              >
                                {completingId === order.id
                                  ? "Đang cập nhật..."
                                  : "Hoàn thành"}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-5 py-12 text-center text-gray-500"
                      >
                        Chưa có đơn hàng nào.{" "}
                        <Link
                          href="/jobs"
                          className="font-medium text-green-600 hover:underline"
                        >
                          Khám phá dịch vụ ngay
                        </Link>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-sm text-gray-500">
              Hiển thị {filteredOrders.length} / {orders.length} đơn hàng
            </p>
          </>
        )}
      </div>
    </main>
  );
}
