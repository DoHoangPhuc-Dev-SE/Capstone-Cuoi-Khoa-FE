
"use client";

import { useEffect, useState } from "react";

const INITIAL_FORM = {
  title: "",
  category: "Programming & Tech",
  price: "",
  deliveryDays: "3",
};

export default function SellerJobForm({
  editingJob = null,
  onSaveJob,
  onCancelEdit,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState("");

  // Nạp thông tin dịch vụ hiện tại vào form khi chỉnh sửa hoặc đặt lại form khi thêm mới.
  useEffect(() => {
    if (editingJob) {
      setFormData({
        title: editingJob.title || "",
        category: editingJob.category || "Programming & Tech",
        price: editingJob.price ?? "",
        deliveryDays: editingJob.deliveryDays ?? "3",
      });
      setErrorMsg("");
    } else {
      setFormData(INITIAL_FORM);
    }
  }, [editingJob]);

  // Cập nhật giá trị của trường tương ứng khi người dùng thay đổi input.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = formData.title.trim();
    const numericPrice = Number(formData.price);
    const numericDays = Number(formData.deliveryDays);

    // Kiểm tra tên dịch vụ, giá bán và thời gian giao hàng trước khi lưu.
    if (!trimmedTitle) {
      setErrorMsg("Vui lòng nhập tên dịch vụ.");
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setErrorMsg("Giá dịch vụ phải lớn hơn 0.");
      return;
    }
    if (!numericDays || numericDays <= 0) {
      setErrorMsg("Thời gian giao hàng phải lớn hơn 0 ngày.");
      return;
    }

    setErrorMsg("");

    // Tạo dữ liệu dịch vụ theo cấu trúc mà hàm xử lý ở component cha cần.
    onSaveJob?.({
      id: editingJob?.id || `JOB-${Date.now()}`,
      title: trimmedTitle,
      category: formData.category,
      price: numericPrice,
      deliveryDays: numericDays,
      status: editingJob?.status || "ACTIVE",
    });

    if (!editingJob) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-gray-900">
          {editingJob ? "Chỉnh sửa dịch vụ" : "Thêm dịch vụ mới"}
        </h2>
        {editingJob && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-xs font-semibold text-gray-500 hover:text-gray-800"
          >
            Hủy sửa
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-700">
            Tên dịch vụ
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="VD: Thiết kế UI/UX dashboard bằng Figma & Tailwind"
            className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-green-600 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">
              Danh mục
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-green-600 focus:outline-none"
            >
              <option value="Programming & Tech">Programming & Tech</option>
              <option value="Graphics & Design">Graphics & Design</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Video & Animation">Video & Animation</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">
              Giá (USD)
            </label>
            <input
              type="number"
              name="price"
              min="1"
              value={formData.price}
              onChange={handleChange}
              placeholder="100"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-green-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-gray-700">
              Giao trong (ngày)
            </label>
            <input
              type="number"
              name="deliveryDays"
              min="1"
              value={formData.deliveryDays}
              onChange={handleChange}
              placeholder="3"
              className="w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-green-600 focus:outline-none"
            />
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-medium text-red-600">{errorMsg}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 sm:w-auto"
        >
          {editingJob ? "Lưu thay đổi" : "Tạo dịch vụ"}
        </button>
      </form>
    </section>
  );
}
