export default function ProfilePortfolio({ portfolio = [] }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-gray-900">Dự án đã thực hiện</h3>

      {portfolio.length > 0 ? (
        // Hiển thị từng dự án trong danh sách portfolio
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portfolio.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg border border-gray-200 bg-gray-50"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-44 w-full object-cover"
              />
              <div className="p-3.5">
                <h4 className="font-semibold text-gray-800">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">Chưa có sản phẩm hoặc dự án nào.</p>
      )}
    </section>
  );
}