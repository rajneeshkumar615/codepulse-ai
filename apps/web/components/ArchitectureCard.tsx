"use client";

interface ArchitectureCardProps {
  architecture: string;
  complexity: string;
}

export default function ArchitectureCard({
  architecture,
  complexity,
}: ArchitectureCardProps) {
  return (
    <div className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">

      <h2 className="text-2xl font-bold text-gray-900">
        🏗 Architecture Intelligence
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        AI-generated analysis of repository structure
      </p>


      <div className="mt-6 grid gap-5 md:grid-cols-2">


        <div className="rounded-xl border bg-gray-50 p-5">

          <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Architecture
          </h3>

          <p className="mt-3 leading-7 text-gray-700">
            {architecture || "No architecture information available."}
          </p>

        </div>



        <div className="rounded-xl border bg-gray-50 p-5">

          <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Complexity
          </h3>

          <p className="mt-3 leading-7 text-gray-700">
            {complexity || "No complexity information available."}
          </p>

        </div>


      </div>

    </div>
  );
}