
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getStoredUser } from "@/lib/authStorage";
import { orderService } from "@/services/orderService";

const STATUS_LABELS = {
  IN_PROGRESS: "Đang thực hiện",
  COMPLETED: "Hoàn thành",
};

// Chuẩn hóa dữ liệu người dùng từ các cấu trúc trả về khác nhau.
function extractUser(rawUser) {
  if (!rawUser || typeof rawUser !== "object") return null;
  return rawUser.content?.user || rawUser.user || rawUser.content || rawUser;
}

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params?.id ? String(params.id) : "";

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [updating, setUpdating] = useState(false);

  const loadOrderDetail = useCallback(async () => {
    if (!orderId) return;

    const user = extractUser(getStoredUser());
    const userId = Number(user?.id ?? user?._id);

    try {
      setLoading(true);
      setError("");
      const data = await orderService.getOrderById(orderId, userId);
      setOrder(data);
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.content ||
          err?.message ||
          "Không thể tải chi tiết đơn hàng."
      );
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    loadOrderDetail();
  }, [loadOrderDetail]);

  const handleMarkCompleted = async () => {
    if (!order?.id) return;
    try {
      setUpdating(true);
      setError("");
      setActionMessage("");
      await orderService.completeOrder(order.id);

      // Cập nhật giao diện ngay sau khi API xác nhận hoàn thành đơn hàng.
      setOrder((prev) =>
        prev ? { ...prev, status: "COMPLETED", hoanThanh: true } : prev
      );

      setActionMessage("Đã cập nhật trạng thái đơn hàng thành Hoàn thành.");
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.content ||
          err?.message ||
          "Không thể cập nhật trạng thái đơn hàng."
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 text-center text-gray-500 shadow">
          Đang tải chi tiết đơn hàng...
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-gray-50 p-8">
        <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-bold text-gray-800">
            {error || "Không tìm thấy đơn hàng"}
          </h1>
          <Link
            href="/orders"
            className="mt-4 inline-block text-green-600 hover:underline"
          >
            Quay lại danh sách đơn hàng
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/orders"
          className="mb-6 inline-block text-sm text-green-600 hover:underline"
        >
          ← Quay lại danh sách đơn hàng
        </Link>

        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">Mã đơn hàng</p>
              <h1 className="text-2xl font-bold text-gray-900">#{order.id}</h1>
            </div>

            <span
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                order.hoanThanh
                  ? "bg-green-100 text-green-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {STATUS_LABELS[order.status] || order.status}
            </span>
          </div>

          {error && (
            <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}
          {actionMessage && (
            <p className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
              {actionMessage}
            </p>
          )}

          <hr className="mb-6" />

          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            Thông tin dịch vụ
          </h2>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Tên dịch vụ</p>
              <p className="font-medium text-gray-800">{order.serviceName}</p>
            </div>

            {order.shortDesc && (
              <div>
                <p className="text-sm text-gray-500">Mô tả dịch vụ</p>
                <p className="text-sm text-gray-700">{order.shortDesc}</p>
              </div>
            )}

            <div>
              <p className="text-sm text-gray-500">Khách hàng</p>
              <p className="font-medium text-gray-800">{order.clientName}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Ngày đặt dịch vụ</p>
              <p className="font-medium text-gray-800">{order.dueDate}</p>
            </div>
          </div>

          <hr className="my-6" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="block text-sm text-gray-600">
                Tổng giá trị đơn hàng
              </span>
              <span className="text-2xl font-bold text-green-600">
                ${order.price}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {order.jobId > 0 && (
                <Link
                  href={`/jobs/${order.jobId}`}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Xem lại dịch vụ
                </Link>
              )}

              {!order.hoanThanh && (
                <button
                  type="button"
                  disabled={updating}
                  onClick={handleMarkCompleted}
                  className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                >
                  {updating ? "Đang cập nhật..." : "Đánh dấu hoàn thành"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
