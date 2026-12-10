export default function ProfileReviews({ reviews = [] }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-gray-900">
        Đánh giá và nhận xét ({reviews.length})
      </h3>

      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => {
            // Chuyển điểm đánh giá thành số và giới hạn trong khoảng từ 0 đến 5
            const stars = Math.max(0, Math.min(5, Number(review.rating) || 0));

            return (
              <div
                key={review.id}
                className="rounded-lg border border-gray-100 bg-gray-50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-gray-800">{review.name}</p>
                  <span className="text-sm font-semibold text-yellow-500">
                    {"★".repeat(stars)}
                    <span className="text-gray-300">{"★".repeat(5 - stars)}</span>
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{review.comment}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-gray-500">Chưa có đánh giá nào.</p>
      )}
    </section>
  );
}