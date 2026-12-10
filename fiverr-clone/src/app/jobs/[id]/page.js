"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import JobDetail from "@/components/jobs/JobDetail";
import JobGallery from "@/components/jobs/JobGallery";
import JobReview from "@/components/jobs/JobReview";

import { jobService } from "@/services/jobService";
import { reviewService } from "@/services/reviewService";

export default function JobDetailPage() {
  const params = useParams();
  const id = params?.id;

  const [job, setJob] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;

    const fetchJobDetail = async () => {
      try {
        setLoading(true);
        setJob(null);
        setReviews([]);
        // Tải thông tin dịch vụ và đánh giá song song, tránh để một API lỗi ảnh hưởng đến API còn lại
        const [jobResult, reviewResult] = await Promise.allSettled([
          jobService.getJobDetail(id),
          reviewService.getReviewsByJob(id),
        ]);

        if (!isMounted) return;

        if (jobResult.status === "fulfilled") {
          const jobResponse = jobResult.value;
          // Chuẩn hóa các dạng dữ liệu trả về từ API trước khi lấy thông tin dịch vụ
          const detailData = Array.isArray(jobResponse)
            ? jobResponse[0]
            : jobResponse?.congViec
              ? jobResponse
              : null;

          if (detailData?.congViec) {
            const apiJob = detailData.congViec;
            // Chuyển dữ liệu API sang cấu trúc thống nhất cho các component giao diện
            setJob({
              id: apiJob.id,
              title: apiJob.tenCongViec,
              sellerName: detailData.tenNguoiTao,
              rating: apiJob.saoCongViec,
              reviewCount: apiJob.danhGia,
              price: apiJob.giaTien,
              image: apiJob.hinhAnh,
              description: apiJob.moTa,
            });
          }
        } else {
          console.error("Lỗi lấy chi tiết công việc:", jobResult.reason);
        }

        if (reviewResult.status === "fulfilled") {
          const reviewResponse = reviewResult.value;
          const apiReviews = Array.isArray(reviewResponse)
            ? reviewResponse
            : Array.isArray(reviewResponse?.content)
              ? reviewResponse.content
              : [];

          setReviews(
            apiReviews.map((review) => ({
              id: review.id,
              userName: review.tenNguoiBinhLuan,
              date: review.ngayBinhLuan,
              rating: review.saoBinhLuan,
              comment: review.noiDung,
            }))
          );
        } else {
          console.warn("Không tải được bình luận:", reviewResult.reason);
        }
      } catch (error) {
        console.error("Lỗi lấy dữ liệu chi tiết công việc:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchJobDetail();
    // Ngăn cập nhật state nếu component đã bị unmount trong lúc chờ API
    return () => {
      isMounted = false;
    };
  }, [id]);

  const images = job?.image ? [job.image] : [];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        {loading ? (
          <p className="py-16 text-center text-gray-500">
            Đang tải chi tiết dịch vụ...
          </p>
        ) : (
          <div className="space-y-8">
            <JobDetail job={job} />

            {job && (
              <>
                <JobGallery images={images} />
                <JobReview reviews={reviews} jobId={job.id} />
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
