
import { CATEGORIES } from "@/constants/categories";
import Link from "next/link";

export default function CategoryList() {
  return (
    <section className="bg-white px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold text-gray-900">
          Explore popular categories
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {/* Hiển thị danh sách danh mục và liên kết đến trang tương ứng. */}
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="rounded-xl border border-gray-200 p-6 font-medium text-gray-800 transition hover:border-green-500 hover:shadow-md"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
