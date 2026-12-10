export default function SellerStats({ stats, loading }) {
  // Hiển thị dấu ... trong khi dữ liệu thống kê đang được tải
  const renderValue = (val) => (loading ? "..." : val);

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {/* Hiển thị các chỉ số về đơn hàng, thu nhập và hiệu suất người bán */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">
          Đơn hoàn thành
        </p>
        <p className="mt-2 text-2xl font-bold text-gray-900">
          {renderValue(stats?.completedOrders ?? 0)}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Điểm thành công:{" "}
          <span className="font-semibold text-green-600">
            {stats?.successScore || "10/10"}
          </span>
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">
          Thu nhập tháng này
        </p>
        <p className="mt-2 text-2xl font-bold text-green-600">
          {renderValue(stats?.monthlyIncome || "$0.00")}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          {stats?.incomeNote || "Cập nhật theo đơn hàng"}
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">
          Hiệu suất phản hồi
        </p>
        <p className="mt-2 text-2xl font-bold text-blue-600">
          {renderValue(stats?.responseRate || "98%")}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          {stats?.responseNote || "Phản hồi nhanh cho khách"}
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">
          Hạng người bán
        </p>
        <p className="mt-2 text-lg font-bold text-amber-600">
          {stats?.badge || "★ Top Rated Seller"}
        </p>
        <p className="mt-1 text-xs text-gray-500">{stats?.sellerHandle}</p>
      </div>
    </section>
  );
}