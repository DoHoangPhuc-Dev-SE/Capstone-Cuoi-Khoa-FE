const STATUS_CONFIG = {
  // Ánh xạ mã trạng thái đơn hàng sang tên hiển thị và màu sắc tương ứng
  IN_PROGRESS: {
    label: "Đang làm",
    className: "bg-blue-100 text-blue-700",
  },
  DELIVERED: {
    label: "Đã giao",
    className: "bg-yellow-100 text-yellow-700",
  },
  COMPLETED: {
    label: "Hoàn thành",
    className: "bg-green-100 text-green-700",
  },
};

export default function OrderStatus({ status }) {
  const current = STATUS_CONFIG[status] || {
    label: status || "Không xác định",
    className: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${current.className}`}
    >
      {current.label}
    </span>
  );
}