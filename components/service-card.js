import Link from "next/link";

export function ServiceCard({ service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group block rounded-3xl border border-transparent bg-white p-6 shadow-soft transform transition hover:-translate-y-2 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">{service.name}</div>
        <div className="text-sm text-gray-500">{`شروع از $${service.basePrice}`}</div>
      </div>
      <p className="mt-3 text-sm text-gray-600 line-clamp-3">{service.summary}</p>
      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs text-gray-500">{service.features?.slice(0,2).join(" • ")}</div>
        <div className="text-sm font-medium text-brand-700">رزرو کنید →</div>
      </div>
    </Link>
  );
}
