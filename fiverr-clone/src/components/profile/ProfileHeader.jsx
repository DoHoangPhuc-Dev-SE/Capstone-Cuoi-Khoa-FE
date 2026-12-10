export default function ProfileHeader({ user }) {
  const displayName = user?.name || "Người dùng";
  // Lấy chữ cái đầu tiên của tên để làm ảnh đại diện thay thế
  const avatarLetter = displayName.trim().charAt(0).toUpperCase() || "U";

  return (
    <section className="flex flex-col items-center gap-5 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row">
      {user?.avatar ? (
        <img
          src={user.avatar}
          alt={displayName}
          className="h-20 w-20 shrink-0 rounded-full border border-gray-200 object-cover"
        />
      ) : (
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-green-600 text-2xl font-bold text-white">
          {avatarLetter}
        </div>
      )}

      <div className="text-center sm:text-left">
        <h2 className="text-2xl font-bold text-gray-900">{displayName}</h2>
        <p className="mt-1 text-sm text-gray-500">
          {user?.email || "Chưa cập nhật email"}
        </p>
        <span className="mt-2 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
          Freelancer • Thành viên Fiverr
        </span>
      </div>
    </section>
  );
}