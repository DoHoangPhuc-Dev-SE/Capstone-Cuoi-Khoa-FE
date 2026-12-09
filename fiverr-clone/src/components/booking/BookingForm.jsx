
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bookingService } from "@/services/bookingService";
import { getStoredUser } from "@/lib/authStorage";

export default function BookingForm({ job }) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    packageType: "basic",
    requirements: "",
    deadline: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

    const user = getStoredUser();

    if (!user) {
      setError("Vui lòng đăng nhập trước khi đặt dịch vụ.");
      return;
    }

    if (!job?.id || !user.id) {
      setError("Không tìm thấy thông tin công việc hoặc tài khoản.");
      console.error("Booking data:", { job, user });
      return;
    }

    const bookingData = {
      id: 0,
      maCongViec: Number(job.id),
      maNguoiThue: Number(user.id),
      ngayThue: new Date().toISOString(),
      hoanThanh: false,
    };

    try {
      setLoading(true);

      const response = await bookingService.createBooking(bookingData);

      console.log("Booking response:", response);

      setSuccess("Đặt dịch vụ thành công!");

      setTimeout(() => {
        router.push("/orders");
      }, 1000);
    } catch (err) {
      console.error("Booking error:", err);
      setError(
        err.data?.message ||
        err.message ||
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
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm"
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
            min={new Date().toISOString().split("T")[0]}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm"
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
            className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 text-sm"
          />
        </div>

        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}

        {success && (
          <p className="text-sm text-green-600">{success}</p>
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
