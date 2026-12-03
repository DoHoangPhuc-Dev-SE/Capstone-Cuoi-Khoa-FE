import Link from "next/link";
import OrderStatus from "./OrderStatus";

export default function OrderDetail({ order }) {
  if (!order) return null;

  return (
    <div>
      <Link
        href="/orders"
        className="mb-6 inline-block text-sm font-medium text-green-600 hover:underline"
      >
        ← Quay lại danh sách đơn hàng
      </Link>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-500">Mã đơn hàng</p>
            <h1 className="text-2xl font-bold text-gray-900">{order.id}</h1>
          </div>

          <OrderStatus status={order.status} />
        </div>

        <hr className="mb-6 border-gray-100" />

        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Thông tin dịch vụ
        </h2>

        <div className="space-y-4 text-sm">
          <div>
            <p className="text-gray-500">Tên dịch vụ</p>
            <p className="mt-1 font-medium text-gray-800">{order.serviceName}</p>
          </div>

          <div>
            <p className="text-gray-500">Khách hàng</p>
            <p className="mt-1 font-medium text-gray-800">{order.clientName}</p>
          </div>

          <div>
            <p className="text-gray-500">Hạn giao hàng</p>
            <p className="mt-1 font-medium text-gray-800">{order.dueDate}</p>
          </div>
        </div>

        <hr className="my-6 border-gray-100" />

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Tổng giá trị đơn hàng</span>
          <span className="text-2xl font-bold text-green-600">
            ${order.price}
          </span>
        </div>
      </div>
    </div>
  );
}