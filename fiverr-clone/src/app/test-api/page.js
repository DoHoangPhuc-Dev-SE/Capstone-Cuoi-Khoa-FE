
"use client";

import { useEffect, useState } from "react";
import { jobService } from "@/services/jobService";

export default function TestApiPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Gọi API lấy danh sách công việc khi trang được tải.
    jobService
      .getAllJobs()
      .then((response) => {
        setData(response.data);
      })
      .catch((err) => {
        console.error("API Error:", err);

        // Ưu tiên lấy thông báo lỗi từ API, nếu không có thì dùng lỗi mặc định.
        setError(
          err.response?.data?.message ||
          err.message ||
          "Không thể kết nối API"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải dữ liệu...</p>;

  if (error) return <p>Lỗi: {error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Kiểm tra API Công việc
      </h1>

      <pre className="whitespace-pre-wrap break-words">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
