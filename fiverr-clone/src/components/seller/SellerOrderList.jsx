import Link from "next/link";

const ORDER_BADGE = {
  IN_PROGRESS: { label: "Đang làm", cls: "bg-blue-100 text-blue-700" },
  DELIVERED: { label: "Đã giao", cls: "bg-yellow-100 text-yellow-700" },
  COMPLETED: { label: "Hoàn thành", cls: "bg-green-100 text-green-700" },
};

export default function SellerOrderList({ orders = [] }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-gray-900">
          Đơn hàng của người bán ({orders.length})
        </h2>
        <Link
          href="/orders"
          className="text-xs font-semibold text-green-600 hover:underline"
        >
          Xem tất cả →
        </Link>
      </div>

      {orders.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                <th className="px-4 py-3">Mã đơn</th>
                <th className="px-4 py-3">Dịch vụ</th>
                <th className="px-4 py-3">Khách</th>
                <th className="px-4 py-3">Giá</th>
                <th className="px-4 py-3">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => {
                const badge = ORDER_BADGE[order.status] || {
                  label: order.status || "Đang xử lý",
                  cls: "bg-gray-100 text-gray-700",
                };

                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-gray-900">
                      <Link href={`/orders/${order.id}`} className="hover:underline">
                        {order.id}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-gray-800">{order.serviceName}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {order.clientName}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-green-700">
                      ${order.price}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span
                        className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${badge.cls}`}
                      >
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-gray-500">
          Hiện chưa có đơn hàng nào.
        </p>
      )}
    </section>
  );
}