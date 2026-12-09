import JobDetail from "@/components/jobs/JobDetail";
import JobGallery from "@/components/jobs/JobGallery";
import JobReview from "@/components/jobs/JobReview";

import { jobService } from "@/services/jobService";
import { reviewService } from "@/services/reviewService";

export default async function JobDetailPage({ params }) {
  const { id } = await params;

  let job = null;
  let reviews = [];

  // Tách riêng để API bình luận lỗi không làm sập cả trang chi tiết dịch vụ
  const [jobResult, reviewResult] = await Promise.allSettled([
    jobService.getJobDetail(id),
    reviewService.getReviewsByJob(id),
  ]);

  if (jobResult.status === "fulfilled") {
    const jobResponse = jobResult.value;
    const detailData = Array.isArray(jobResponse)
      ? jobResponse[0]
      : jobResponse?.congViec
        ? jobResponse
        : null;

    if (detailData?.congViec) {
      const apiJob = detailData.congViec;

      job = {
        id: apiJob.id,
        title: apiJob.tenCongViec,
        sellerName: detailData.tenNguoiTao,
        rating: apiJob.saoCongViec,
        reviewCount: apiJob.danhGia,
        price: apiJob.giaTien,
        image: apiJob.hinhAnh,
        description: apiJob.moTa,
      };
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

    reviews = apiReviews.map((review) => ({
      id: review.id,
      userName: review.tenNguoiBinhLuan,
      date: review.ngayBinhLuan,
      rating: review.saoBinhLuan,
      comment: review.noiDung,
    }));
  } else {
    console.warn("Không tải được bình luận:", reviewResult.reason);
  }

  const images = job?.image ? [job.image] : [];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-8">
          <JobDetail job={job} />

          {job && (
            <>
              <JobGallery images={images} />
              <JobReview reviews={reviews} jobId={job.id} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}