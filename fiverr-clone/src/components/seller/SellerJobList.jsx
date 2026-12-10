export default function SellerJobList({ jobs = [], onEditJob, onDeleteJob }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">
          Dịch vụ đang quản lý ({jobs.length})
        </h2>
      </div>

      {jobs.length > 0 ? (
        <div className="divide-y divide-gray-100">
          {/* Hiển thị từng dịch vụ cùng thông tin và thao tác quản lý */}
          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex flex-col justify-between gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-semibold text-gray-900">{job.title}</p>
                <p className="mt-1 text-xs text-gray-500">
                  {job.category} • Giao trong {job.deliveryDays} ngày
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-base font-bold text-green-700">
                  ${job.price}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onEditJob?.(job)}
                    className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
                  >
                    Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteJob?.(job.id)}
                    className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-gray-500">
          Chưa có dịch vụ nào. Thêm dịch vụ mới ở form bên cạnh nhé.
        </p>
      )}
    </section>
  );
}