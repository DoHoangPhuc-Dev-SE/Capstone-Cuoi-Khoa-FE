
import Link from "next/link";
import OrderCard from "./OrderCard";
import OrderStatus from "./OrderStatus";

export default function OrderList({ orders = [] }) {
  // Hiển thị thông báo khi danh sách đơn hàng không hợp lệ hoặc rỗng.
  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
        <p className="text-base font-semibold text-gray-700">
          Không tìm thấy đơn hàng nào
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Thử chuyển sang bộ lọc trạng thái khác để xem thêm đơn hàng.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Hiển thị đơn hàng dạng thẻ trên thiết bị di động. */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>

      {/* Hiển thị đơn hàng dạng bảng trên màn hình từ kích thước md trở lên. */}
      <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
              <th className="px-5 py-4">Mã đơn</th>
              <th className="px-5 py-4">Dịch vụ</th>
              <th className="px-5 py-4">Khách hàng</th>
              <th className="px-5 py-4">Hạn giao</th>
              <th className="px-5 py-4">Giá</th>
              <th className="px-5 py-4">Trạng thái</th>
              <th className="px-5 py-4">Thao tác</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
            {orders.map((order) => (
              <tr key={order.id} className="transition hover:bg-gray-50">
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-900">
                  {order.id}
                </td>
                <td className="max-w-xs px-5 py-4 font-medium text-gray-800">
                  {order.serviceName}
                </td>
                <td className="whitespace-nowrap px-5 py-4">{order.clientName}</td>
                <td className="whitespace-nowrap px-5 py-4">{order.dueDate}</td>
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-green-700">
                  ${order.price}
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <OrderStatus status={order.status} />
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <Link
                    href={`/orders/${order.id}`}
                    className="font-medium text-blue-600 transition hover:text-blue-800 hover:underline"
                  >
                    Xem chi tiết
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
