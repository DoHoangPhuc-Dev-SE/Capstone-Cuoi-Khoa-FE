
"use client";

import { useEffect, useState } from "react";
import { categoryService } from "@/services/categoryServices";
import { SORT_OPTIONS } from "@/constants/sortOptions";

export default function JobFilter({ onFilterChange }) {
  const [category, setCategory] = useState("all");
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState("popular");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    // Lấy danh sách danh mục công việc từ API khi component được tải.
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAllCategories();
        setCategories(response || []);
      } catch (error) {
        console.error("Lỗi lấy danh sách danh mục:", error);
      }
    };

    fetchCategories();
  }, []);

  // Gửi các điều kiện lọc hiện tại lên component cha.
  const handleFilterChange = (newFilters) => {
    onFilterChange?.(newFilters);
  };

  const handleCategoryChange = (event) => {
    const value = event.target.value;
    setCategory(value);

    handleFilterChange({
      category: value,
      sortBy,
      maxPrice,
    });
  };

  const handleSortChange = (event) => {
    const value = event.target.value;
    setSortBy(value);

    handleFilterChange({
      category,
      sortBy: value,
      maxPrice,
    });
  };

  const handlePriceChange = (event) => {
    const value = event.target.value;
    setMaxPrice(value);

    handleFilterChange({
      category,
      sortBy,
      maxPrice: value,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">
          Category
        </label>

        <select
          value={category}
          onChange={handleCategoryChange}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-600"
        >
          <option value="all">All Categories</option>

          {categories.map((item) => (
            <option key={item.id} value={String(item.id)}>
              {item.tenLoaiCongViec}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">
          Sort By
        </label>

        <select
          value={sortBy}
          onChange={handleSortChange}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-600"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-gray-700">
          Maximum Price ($)
        </label>

        <input
          type="number"
          min="0"
          value={maxPrice}
          onChange={handlePriceChange}
          placeholder="Enter price"
          className="w-36 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-600"
        />
      </div>
    </div>
  );
}
