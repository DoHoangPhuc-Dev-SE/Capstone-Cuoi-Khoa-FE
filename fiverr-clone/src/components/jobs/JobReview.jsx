
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { reviewService } from "@/services/reviewService";
import { getStoredUser } from "@/lib/authStorage";

export default function JobReview({ reviews = [], jobId }) {
  const router = useRouter();

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const user = getStoredUser();

    if (!user || !user.id) {
      setError("Bạn cần đăng nhập để gửi đánh giá.");
      return;
    }

    if (!comment.trim()) {
      setError("Vui lòng nhập nội dung đánh giá.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        id: 0,
        maCongViec: Number(jobId),
        maNguoiBinhLuan: user.id,
        ngayBinhLuan: new Date().toISOString(),
        noiDung: comment.trim(),
        saoBinhLuan: rating,
      };

      await reviewService.createReview(payload);

      setComment("");
      setRating(5);
      setSuccess("Đánh giá của bạn đã được gửi thành công!");

      router.refresh();
    } catch (err) {
      setError(
        err.response?.data?.content ||
        err.response?.data?.message ||
        err.message ||
        "Không thể gửi đánh giá. Vui lòng thử lại."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-8">
      <h2 className="mb-6 text-xl font-bold text-gray-900">
        Customer Reviews ({reviews.length})
      </h2>

      {/* Form đánh giá */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">
        <h3 className="text-lg font-semibold text-gray-900">
          Write a Review
        </h3>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Chọn số sao */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Your Rating
            </label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`text-3xl transition ${
                    star <= rating
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}

              <span className="ml-2 self-center text-sm text-gray-600">
                {rating}/5
              </span>
            </div>
          </div>

          {/* Nội dung đánh giá */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Your Comment
            </label>

            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Share your experience..."
              rows={4}
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-600"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
              {error.includes("đăng nhập") && (
                <>
                  {" "}
                  <Link
                    href="/login"
                    className="font-semibold underline"
                  >
                    Sign in
                  </Link>
                </>
              )}
            </p>
          )}

          {success && (
            <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>

      {/* Danh sách đánh giá */}
      {reviews.length === 0 ? (
        <div className="rounded-lg border border-gray-200 p-6">
          <p className="text-sm text-gray-500">
            This service has no reviews yet.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-lg border border-gray-200 bg-white p-5"
            >
              {/* Reviewer Information */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
                  {review.userName?.charAt(0) || "U"}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    {review.userName || "Anonymous"}
                  </h3>

                  <p className="text-xs text-gray-500">
                    {review.date || "Recently"}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-3 text-yellow-500">
                {Array.from(
                  {
                    length: Math.min(
                      5,
                      Math.max(0, Number(review.rating) || 0)
                    ),
                  },
                  () => "★"
                ).join("")}

                <span className="ml-2 text-sm font-semibold text-gray-700">
                  {Math.min(5, Math.max(0, Number(review.rating) || 0))}/5
                </span>
              </div>

              {/* Comment */}
              <p className="mt-3 text-sm leading-6 text-gray-600">
                {review.comment || "No comment provided."}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
