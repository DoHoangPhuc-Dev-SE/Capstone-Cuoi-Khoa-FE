
"use client";

import { useEffect, useState } from "react";

import JobSearch from "@/components/jobs/JobSearch";
import JobFilter from "@/components/jobs/JobFilter";
import JobList from "@/components/jobs/JobList";

import { jobService } from "@/services/jobService";
import { categoryService } from "@/services/categoryServices";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");

  const [filters, setFilters] = useState({
    category: "all",
    sortBy: "popular",
    maxPrice: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Lấy danh sách công việc và danh mục từ API
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const [jobsResponse, categoriesResponse] = await Promise.all([
          jobService.getAllJobs(),
          categoryService.getAllCategoryDetails(),
        ]);

        const apiJobs = jobsResponse.data.content || [];
        const categoryGroups = categoriesResponse.data.content || [];

        // Ánh xạ ID danh mục chi tiết sang ID danh mục lớn
        const detailToMainCategory = new Map();

        categoryGroups.forEach((group) => {
          (group.dsChiTietLoai || []).forEach((detail) => {
            const detailId = String(detail.id);

            if (!detailToMainCategory.has(detailId)) {
              detailToMainCategory.set(
                detailId,
                String(group.maLoaiCongviec)
              );
            }
          });
        });

        // Chuyển dữ liệu API sang định dạng giao diện
        const formattedJobs = apiJobs.map((job) => ({
          id: job.id,
          title: job.tenCongViec,
          sellerName: `Freelancer #${job.nguoiTao}`,
          rating: job.saoCongViec,
          reviewCount: job.danhGia,
          price: job.giaTien,
          image: job.hinhAnh,
          category:
            detailToMainCategory.get(
              String(job.maChiTietLoaiCongViec)
            ) || "unknown",
        }));

        setJobs(formattedJobs);
      } catch (err) {
        console.error("Lỗi lấy dữ liệu:", err);
        setError("Không thể tải danh sách công việc.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Tìm kiếm, lọc và sắp xếp công việc
  const filteredJobs = jobs
    .filter((job) =>
      job.title?.toLowerCase().includes(keyword.toLowerCase())
    )
    .filter((job) =>
      filters.category === "all"
        ? true
        : job.category === filters.category
    )
    .filter((job) =>
      filters.maxPrice
        ? Number(job.price) <= Number(filters.maxPrice)
        : true
    )
    .sort((a, b) => {
      if (filters.sortBy === "price-low") {
        return Number(a.price) - Number(b.price);
      }

      if (filters.sortBy === "price-high") {
        return Number(b.price) - Number(a.price);
      }

      return Number(b.rating || 0) - Number(a.rating || 0);
    });

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Explore Freelance Services
        </h1>

        <p className="mb-8 text-gray-600">
          Find the right freelancer for your project.
        </p>

        <div className="mb-8 grid gap-4 md:grid-cols-[2fr_1fr]">
          <JobSearch onSearch={setKeyword} />

          <JobFilter onFilterChange={setFilters} />
        </div>

        {loading ? (
          <p className="py-10 text-center">
            Đang tải công việc...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        ) : (
          <JobList jobs={filteredJobs} />
        )}
      </div>
    </main>
  );
}
