export default function ProfileInfo({ user }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-gray-900">Thông tin cá nhân</h3>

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
    </section>
  );
}