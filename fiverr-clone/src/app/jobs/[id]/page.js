import JobDetail from "@/components/jobs/JobDetail";
import JobGallery from "@/components/jobs/JobGallery";
import JobReview from "@/components/jobs/JobReview";


const sampleJobs = [
  {
    id: "1",
    title: "I will create a professional website for your business",
    sellerName: "John Smith",
    rating: 4.9,
    reviewCount: 120,
    price: 50,
    image: "https://placehold.co/800x600",
    description:
      "I will create a modern, responsive and professional website for your business. The website will work smoothly on desktop, tablet and mobile devices.",
  },
  {
    id: "2",
    title: "I will design a modern and creative logo",
    sellerName: "Anna Design",
    rating: 4.8,
    reviewCount: 85,
    price: 30,
    image: "https://placehold.co/800x600",
    description:
      "I will design a unique, memorable and professional logo that represents your brand identity.",
  },
  {
    id: "3",
    title: "I will develop a professional mobile application",
    sellerName: "David Developer",
    rating: 5,
    reviewCount: 60,
    price: 100,
    image: "https://placehold.co/800x600",
    description:
      "I will develop a modern mobile application with a user-friendly interface and smooth performance.",
  },
];


const sampleImages = [
  "https://placehold.co/800x600",
  "https://placehold.co/800x600",
  "https://placehold.co/800x600",
];

const sampleReviews = [
  {
    id: 1,
    userName: "Michael",
    date: "November 10, 2026",
    rating: 5,
    comment: "Excellent work! The website looks professional.",
  },
  {
    id: 2,
    userName: "Sarah",
    date: "November 12, 2026",
    rating: 4,
    comment: "Great communication and good quality.",
  },
];

export default async function JobDetailPage({ params }) {
  const { id } = await params;

  const job = sampleJobs.find(
  (item) => item.id === id
);

 return (
  <main className="min-h-screen bg-gray-50 px-6 py-10">
    <div className="mx-auto max-w-7xl">
      <div className="space-y-8">
        <JobDetail job={job} />
        <JobGallery images={sampleImages} />
        <JobReview reviews={sampleReviews} />
      </div>
    </div>
  </main>
);
}