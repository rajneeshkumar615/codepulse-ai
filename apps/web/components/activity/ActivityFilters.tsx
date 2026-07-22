"use client";

export default function ActivityFilters() {
  return (
    <div className="flex flex-wrap gap-3">

      {[
        "All",
        "Analysis",
        "Repositories",
        "Security",
        "AI",
      ].map((item) => (
        <button
          key={item}
          className="rounded-xl border px-4 py-2 text-sm transition hover:bg-muted"
        >
          {item}
        </button>
      ))}

    </div>
  );
}