 "use client";

import { Activity, Clock3, ShieldCheck } from "lucide-react";

interface ReportStatusBarProps {
  repository: string;
  score: number;
  health: string;
  lastAnalyzed: string | Date | undefined;
}

export default function ReportStatusBar({
  repository,
  score,
  health,
  lastAnalyzed,
}: ReportStatusBarProps) {
  const lastAnalyzedDate = lastAnalyzed
    ? lastAnalyzed instanceof Date
      ? lastAnalyzed
      : new Date(lastAnalyzed)
    : null;

  return (
    <div className="sticky top-4 z-40 mb-8 rounded-3xl border border-border/60 bg-background/80 shadow-lg backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">

        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Repository
          </p>

          <h3 className="mt-1 text-2xl font-bold tracking-tight">
            {repository}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3">

          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 transition hover:border-blue-500/30">
            <Activity className="h-5 w-5 text-blue-400" />
            <span className="text-sm font-medium">
              Score
              <span className="ml-1 rounded-md bg-blue-500/15 px-2 py-0.5 font-semibold text-blue-400">
                {score}/100
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 transition hover:border-blue-500/30">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 text-sm font-semibold text-emerald-400">
              {health}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 transition hover:border-blue-500/30">
            <Clock3 className="h-5 w-5 text-amber-400" />
            <span className="text-sm font-medium">
              {lastAnalyzedDate && !isNaN(lastAnalyzedDate.getTime())
                ? lastAnalyzedDate.toLocaleString([], {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })
                : "Unknown"}
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}