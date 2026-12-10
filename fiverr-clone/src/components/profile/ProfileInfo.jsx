
"use client";

import { useEffect, useState } from "react";

export default function ProfileInfo({ user, onSave, saving = false }) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  // Đồng bộ thông tin cá nhân vào form khi dữ liệu người dùng thay đổi.
  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

  function handleCancel() {
    setName(user?.name || "");
    setPhone(user?.phone || "");
    setIsEditing(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!onSave) return;

    // Gửi họ tên và số điện thoại đã loại bỏ khoảng trắng thừa để lưu.
    const ok = await onSave({ name: name.trim(), phone: phone.trim() });
    if (ok) {
      setIsEditing(false);
    }
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-gray-900">Thông tin cá nhân</h3>
        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Chỉnh sửa
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-gray-600">Họ và tên</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-green-600"
              />
            </div>

            <div>
              <label className="block text-gray-600">Số điện thoại</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-green-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
            >
              {saving ? "Đang lưu..." : "Lưu thay đổi"}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              disabled={saving}
              className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
            >
              Hủy
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
          <div>
            <p className="text-gray-500">Họ và tên</p>
            <p className="mt-1 font-medium text-gray-800">
              {user?.name || "Chưa cập nhật"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Email</p>
            <p className="mt-1 font-medium text-gray-800">
              {user?.email || "Chưa cập nhật"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">Số điện thoại</p>
            <p className="mt-1 font-medium text-gray-800">
              {user?.phone || "Chưa cập nhật"}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
