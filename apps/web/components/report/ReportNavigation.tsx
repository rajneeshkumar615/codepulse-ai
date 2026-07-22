"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "pipeline", label: "Pipeline" },
  { id: "health", label: "Health" },
  { id: "analytics", label: "Analytics" },
  { id: "techstack", label: "Tech Stack" },
  { id: "summary", label: "Summary" },
  { id: "risk", label: "Risk" },
  { id: "intelligence", label: "Intelligence" },
  { id: "insights", label: "Insights" },
];

export default function ReportNavigation() {
  const [active, setActive] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      {
        threshold: 0.35,
      }
    );

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-20 z-40 mb-8 rounded-2xl border border-border bg-card/90 p-3 backdrop-blur">
      <div className="flex flex-wrap gap-2">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() =>
              document
                .getElementById(section.id)
                ?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
            }
            className={`rounded-xl px-4 py-2 text-sm transition ${
              active === section.id
                ? "bg-blue-600 text-white"
                : "hover:bg-muted"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </div>
  );
}