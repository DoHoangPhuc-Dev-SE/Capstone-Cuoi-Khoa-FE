
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { bookingService } from "@/services/bookingService";
import { getStoredUser } from "@/lib/authStorage";

// Chuẩn hóa dữ liệu người dùng từ các cấu trúc response khác nhau.
function extractUser(rawUser) {
  if (!rawUser || typeof rawUser !== "object") return null;
  return rawUser.content?.user || rawUser.user || rawUser.content || rawUser;
}

function getTodayDateInput() {
  return new Date().toISOString().split("T")[0];
}

export default function BookingForm({ job }) {
  const router = useRouter();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    packageType: "basic",
    deadline: "",
    requirements: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    // Xóa bộ hẹn giờ chuyển trang nếu component bị unmount.
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    // Lấy thông tin người dùng đã đăng nhập và xác định ID công việc.
    const user = extractUser(getStoredUser());
    const userId = Number(user?.id ?? user?._id);
    const jobId = Number(job?.id ?? job?._id);

    // Kiểm tra người dùng đã đăng nhập và có ID hợp lệ.
    if (!user || !Number.isFinite(userId) || userId <= 0) {
      setError("Vui lòng đăng nhập trước khi đặt dịch vụ.");
      return;
    }

    if (!Number.isFinite(jobId) || jobId <= 0) {
      setError("Không tìm thấy thông tin công việc hợp lệ.");
      return;
    }

    if (!formData.deadline || !formData.requirements.trim()) {
      setError("Vui lòng chọn ngày dự kiến và nhập yêu cầu công việc.");
      return;
    }

    // Chuẩn bị dữ liệu đặt dịch vụ theo cấu trúc API yêu cầu.
    const bookingPayload = {
      id: 0,
      maCongViec: jobId,
      maNguoiThue: userId,
      ngayThue: new Date().toISOString(),
      hoanThanh: false,
    };

    try {
      setLoading(true);
      await bookingService.createBooking(bookingPayload);
      setSuccess("Đặt dịch vụ thành công! Đang chuyển sang đơn hàng...");

      // Chờ hiển thị thông báo thành công rồi chuyển sang trang đơn hàng.
      redirectTimerRef.current = setTimeout(() => {
        router.push("/orders");
      }, 1000);
    } catch (err) {
      setError(
        err?.data?.message ||
          err?.data?.content ||
          err?.message ||
          "Không thể đặt dịch vụ. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">
        Book This Service
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Select Package
          </label>
          <select
            name="packageType"
            value={formData.packageType}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600"
          >
            <option value="basic">Basic Package</option>
            <option value="standard">Standard Package</option>
            <option value="premium">Premium Package</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Expected Deadline
          </label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={getTodayDateInput()}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Project Requirements
          </label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            placeholder="Describe what you need from the freelancer..."
            rows={5}
            required
            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600"
          />
        </div>

        {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        {success && (
          <p className="text-sm font-medium text-green-600">{success}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Processing..." : "Continue to Booking"}
        </button>
      </form>
    </div>
  );
}
