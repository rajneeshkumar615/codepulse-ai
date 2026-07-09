"use client";

interface PerformanceCardProps {
  items: string[];
}

export default function PerformanceCard({
  items,
}: PerformanceCardProps) {
  return (
    <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold text-gray-900">
        ⚡ Performance Intelligence
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        AI analysis of repository performance characteristics
      </p>


      <div className="mt-6 space-y-4">

        {items?.map((item, index) => (

          <div
            key={index}
            className="rounded-xl border bg-gray-50 p-4"
          >

            <div className="flex gap-3">

              <div className="mt-1 text-green-600">
                ✓
              </div>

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