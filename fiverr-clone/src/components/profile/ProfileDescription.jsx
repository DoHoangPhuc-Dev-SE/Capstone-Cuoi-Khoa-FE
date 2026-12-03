export default function ProfileDescription({ description }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="mb-3 text-lg font-bold text-gray-900">Giới thiệu bản thân</h3>
      <p className="text-sm leading-relaxed text-gray-600">
        {description || "Chưa có phần giới thiệu bản thân."}
      </p>
    </section>
  );
}