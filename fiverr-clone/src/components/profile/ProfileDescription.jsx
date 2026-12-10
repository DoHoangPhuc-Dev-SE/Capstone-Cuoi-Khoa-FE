
"use client";

import { useEffect, useState } from "react";

export default function ProfileDescription({ description, onSave, saving = false }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState("");

  // Đồng bộ nội dung chỉnh sửa khi dữ liệu giới thiệu từ component cha thay đổi.
  useEffect(() => {
    setText(description || "");
  }, [description]);

  function handleCancel() {
    // Khôi phục nội dung ban đầu khi người dùng hủy chỉnh sửa.
    setText(description || "");
    setIsEditing(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!onSave) return;

    // Gửi nội dung đã loại bỏ khoảng trắng thừa ở hai đầu để lưu.
    const ok = await onSave(text.trim());
    if (ok) {
      setIsEditing(false);
    }
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-gray-900">Giới thiệu bản thân</h3>
        {onSave && !isEditing && (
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
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-lg border border-gray-300 p-3 text-sm text-gray-800 outline-none focus:border-green-600"
          />
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
            >
              {saving ? "Đang lưu..." : "Lưu mô tả"}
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
        <p className="text-sm leading-relaxed text-gray-600">
          {description || "Chưa có phần giới thiệu bản thân."}
        </p>
      )}
    </section>
  );
}
