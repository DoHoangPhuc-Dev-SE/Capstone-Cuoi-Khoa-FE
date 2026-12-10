
"use client";

import { useEffect, useState } from "react";

// Chuẩn hóa danh sách kỹ năng từ mảng hoặc chuỗi phân cách bằng dấu phẩy.
function normalizeSkills(skills) {
  if (Array.isArray(skills)) {
    return skills.filter(Boolean);
  }
  if (typeof skills === "string" && skills.trim()) {
    return skills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

export default function ProfileSkill({ skills = [], onSave, saving = false }) {
  const [isEditing, setIsEditing] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [draftSkills, setDraftSkills] = useState([]);

  const normalizedList = normalizeSkills(skills);

  // Đồng bộ danh sách kỹ năng tạm thời khi dữ liệu từ component cha thay đổi.
  useEffect(() => {
    setDraftSkills(normalizeSkills(skills));
  }, [skills]);

  function handleAddSkill(e) {
    e.preventDefault();
    const trimmed = skillInput.trim();

    // Không thêm kỹ năng rỗng hoặc đã tồn tại trong danh sách.
    if (!trimmed || draftSkills.includes(trimmed)) return;

    setDraftSkills((prev) => [...prev, trimmed]);
    setSkillInput("");
  }

  function handleRemoveSkill(target) {
    setDraftSkills((prev) => prev.filter((item) => item !== target));
  }

  async function handleSaveSkills() {
    if (!onSave) return;

    // Gửi toàn bộ danh sách kỹ năng sau khi chỉnh sửa để lưu.
    const ok = await onSave(draftSkills);
    if (ok) {
      setIsEditing(false);
    }
  }

  function handleCancel() {
    setDraftSkills(normalizedList);
    setSkillInput("");
    setIsEditing(false);
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-gray-900">Kỹ năng</h3>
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
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              placeholder="Nhập kỹ năng (vd: ReactJS)"
              className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="rounded-lg bg-gray-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-gray-900"
            >
              Thêm
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {draftSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm font-medium text-gray-700"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-xs font-bold text-red-500 hover:text-red-700"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSaveSkills}
              disabled={saving}
              className="rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
            >
              {saving ? "Đang lưu..." : "Lưu kỹ năng"}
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
        </div>
      ) : normalizedList.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {normalizedList.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-sm font-medium text-gray-700"
            >
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">Chưa có kỹ năng nào được thêm.</p>
      )}
    </section>
  );
}
