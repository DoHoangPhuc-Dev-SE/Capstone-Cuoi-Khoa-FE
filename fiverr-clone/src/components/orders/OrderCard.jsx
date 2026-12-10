import Link from "next/link";
import OrderStatus from "./OrderStatus";

export default function OrderCard({ order }) {
  // Không hiển thị thẻ nếu không có dữ liệu đơn hàng
  if (!order) return null;

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-green-300">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-bold text-gray-900">{order.id}</span>
        <OrderStatus status={order.status} />
      </div>

      <h3 className="mt-3 text-base font-semibold text-gray-800">
        {order.serviceName}
      </h3>

      <div className="mt-3 space-y-1 text-sm text-gray-600">
        <p>
          <span className="text-gray-400">Khách hàng:</span> {order.clientName}
        </p>
        <p>
          <span className="text-gray-400">Hạn giao:</span> {order.dueDate}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
        <span className="text-base font-bold text-green-700">
          ${order.price}
        </span>

        <Link
          href={`/orders/${order.id}`}
          className="text-sm font-semibold text-blue-600 transition hover:text-blue-800 hover:underline"
        >
          Xem chi tiết →
        </Link>
      </div>
    </article>
  );
}