"use client";

interface Props {
  title: string;
  value: string | number;
}

export default function ReportStatCard({
  title,
  value,
}: Props) {
  return (
    <div className="group rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md">

      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <h3 className="mt-3 truncate text-2xl font-bold text-gray-900">
        {value || "--"}
      </h3>

      <div className="mt-4 h-1 w-10 rounded-full bg-gray-200 transition group-hover:w-16" />

    </div>
  );
}