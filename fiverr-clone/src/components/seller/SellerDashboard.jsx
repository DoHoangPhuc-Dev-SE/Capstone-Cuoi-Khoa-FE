import SellerStats from "./SellerStats";
import SellerJobForm from "./SellerJobForm";
import SellerJobList from "./SellerJobList";
import SellerOrderList from "./SellerOrderList";

export default function SellerDashboard({
  stats,
  loading,
  usingFallback,
  jobs,
  editingJob,
  onSaveJob,
  onEditJob,
  onCancelEdit,
  onDeleteJob,
  orders,
}) {
  const displayName = stats?.sellerName || "Đỗ Hoàng Phúc";
  // Lấy chữ cái đầu tiên của tên người bán để làm ảnh đại diện thay thế
  const avatarLetter = displayName.trim().charAt(0).toUpperCase() || "P";

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard Người Bán (Seller)
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Quản lý thống kê, dịch vụ đang cung cấp và đơn hàng của bạn.
          </p>
        </div>

        {usingFallback && !loading && (
          <span className="w-fit rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
            Đang hiển thị dữ liệu mẫu
          </span>
        )}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:flex-row">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-green-600 text-xl font-bold text-white">
            {avatarLetter}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{displayName}</h2>
            <p className="text-sm text-gray-500">
              {stats?.sellerHandle} •{" "}
              <span className="font-semibold text-amber-600">
                {stats?.badge}
              </span>
            </p>
          </div>
        </div>
      </div>
      {/* Tổng hợp thống kê, quản lý dịch vụ và theo dõi đơn hàng của người bán. */}
      <SellerStats stats={stats} loading={loading} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SellerJobForm
            editingJob={editingJob}
            onSaveJob={onSaveJob}
            onCancelEdit={onCancelEdit}
          />
        </div>
        <div className="lg:col-span-7">
          <SellerJobList
            jobs={jobs}
            onEditJob={onEditJob}
            onDeleteJob={onDeleteJob}
          />
        </div>
      </div>

      <SellerOrderList orders={orders} />
    </div>
  );
}