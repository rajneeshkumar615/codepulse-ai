"use client";

interface InsightListCardProps {
  title: string;
  items: string[];
}

export default function InsightListCard({
  title,
  items,
}: InsightListCardProps) {
  return (
    <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold text-gray-900">
        {title}
      </h2>


      <div className="mt-5 space-y-3">

        {items?.map((item, index) => (

          <div
            key={index}
            className="rounded-xl border bg-gray-50 p-4"
          >

            <div className="flex gap-3">

              <span className="text-blue-600">
                •
              </span>

              <p className="leading-7 text-gray-700">
                {item}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}