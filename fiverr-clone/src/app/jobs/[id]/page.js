
import JobDetail from "@/components/jobs/JobDetail";
import JobGallery from "@/components/jobs/JobGallery";
import JobReview from "@/components/jobs/JobReview";

import { jobService } from "@/services/jobService";
import { reviewService } from "@/services/reviewService";

export default async function JobDetailPage({ params }) {
  const { id } = await params;

  let job = null;
  let reviews = [];

  try {
    // Gọi đồng thời API chi tiết công việc và bình luận
    const [jobResponse, reviewResponse] = await Promise.all([
      jobService.getJobDetail(id),
      reviewService.getReviewsByJob(id),
    ]);

    // Lấy thông tin chi tiết công việc
    const detailData = jobResponse.data.content?.[0];

    if (detailData) {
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

    // Chuyển dữ liệu bình luận sang định dạng JobReview
    const apiReviews = reviewResponse.data.content || [];

    reviews = apiReviews.map((review) => ({
      id: review.id,
      userName: review.tenNguoiBinhLuan,
      date: review.ngayBinhLuan,
      rating: review.saoBinhLuan,
      comment: review.noiDung,
    }));

  } catch (error) {
    console.error("Lỗi lấy dữ liệu chi tiết công việc:", error);
  }

  // Tạo danh sách ảnh cho JobGallery
  const images = job?.image ? [job.image] : [];

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="space-y-8">
          <JobDetail job={job} />

          {job && (
            <>
              <JobGallery images={images} />
              <JobReview reviews={reviews} jobId={job.id}/>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
