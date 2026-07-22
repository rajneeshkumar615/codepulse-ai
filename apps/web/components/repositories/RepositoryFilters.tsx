"use client";

import {
  Filter,
  SlidersHorizontal,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const FILTERS = [
  {
    label: "All",
    value: "all",
    icon: Filter,
  },
  {
    label: "Next.js",
    value: "Next.js",
    icon: Sparkles,
  },
  {
    label: "React",
    value: "React",
    icon: Sparkles,
  },
  {
    label: "TypeScript",
    value: "TypeScript",
    icon: CheckCircle2,
  },
  {
    label: "JavaScript",
    value: "JavaScript",
    icon: CheckCircle2,
  },
  {
    label: "Production",
    value: "Production",
    icon: ShieldCheck,
  },
  {
    label: "Recently Updated",
    value: "Recently Updated",
    icon: Clock3,
  },
];

interface RepositoryFiltersProps {
  language: string;
  onLanguageChange: (value: string) => void;
}

export default function RepositoryFilters({
  language,
  onLanguageChange,
}: RepositoryFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">

      {/* Left */}

      <div className="flex flex-wrap gap-3">

        {FILTERS.map((item) => {
          const Icon = item.icon;

          const selected = language === item.value;

          return (
            <button
              key={item.label}
              onClick={() => onLanguageChange(item.value)}
              className={`flex items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                selected
                  ? "border-cyan-500 bg-cyan-600 text-white shadow-lg shadow-cyan-600/20"
                  : "border-border bg-card hover:border-cyan-500/40 hover:bg-muted"
              }`}
            >
              <Icon className="h-4 w-4" />

              {item.label}
            </button>
          );
        })}

      </div>

      {/* Right */}

      <button className="flex items-center gap-2 rounded-2xl border bg-card px-4 py-2 text-sm font-medium transition hover:border-cyan-500 hover:bg-muted">

        <SlidersHorizontal className="h-4 w-4" />

        Advanced Filters

      </button>

    </div>
  );
}