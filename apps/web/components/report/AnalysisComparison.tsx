 "use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface AnalysisItem {
  aiReport: {
    score: number;
  };
}

interface Props {
  history: AnalysisItem[];
}

export default function AnalysisComparison({ history }: Props) {
  const current = history?.[0] ?? null;
  const previous = history?.[1] ?? null;

  if (!current || !previous) {
    return (
      <div className="rounded-3xl border border-border bg-card p-10 text-center">
        <h2 className="text-xl font-bold">Analysis Comparison</h2>
        <p className="mt-3 text-muted-foreground">
          Run another repository analysis to compare engineering improvements over time.
        </p>
      </div>
    );
  }

  const latestScore = current.aiReport?.score ?? 0;
  const previousScore = previous.aiReport?.score ?? 0;
  const diff = latestScore - previousScore;
  const improved = diff > 0;
  const declined = diff < 0;
  const percentage =
    previousScore > 0 ? ((diff / previousScore) * 100).toFixed(1) : null;

  return (
    <div className="rounded-3xl border border-border bg-card p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Analysis Comparison</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Compare the latest repository analysis against the previous run.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-background/40 p-6">
          <p className="text-sm text-muted-foreground">Latest Score</p>
          <h3 className="mt-3 text-4xl font-black">{latestScore}</h3>
        </div>

        <div className="rounded-2xl border border-border bg-background/40 p-6">
          <p className="text-sm text-muted-foreground">Previous Score</p>
          <h3 className="mt-3 text-4xl font-black">{previousScore}</h3>
        </div>

        <div className="rounded-2xl border border-border bg-background/40 p-6">
          <p className="text-sm text-muted-foreground">Change</p>

          <div className="mt-4 flex items-center gap-3">
            {improved && <TrendingUp className="h-7 w-7 text-emerald-400" />}
            {declined && <TrendingDown className="h-7 w-7 text-red-400" />}
            {!improved && !declined && (
              <Minus className="h-7 w-7 text-yellow-400" />
            )}

            <span
              className={`text-4xl font-black ${
                improved
                  ? "text-emerald-400"
                  : declined
                  ? "text-red-400"
                  : "text-yellow-400"
              }`}
            >
              {diff > 0 ? "+" : ""}
              {diff}
            </span>
          </div>

          <p className="mt-3 rounded-lg bg-background/40 px-3 py-2 text-sm text-muted-foreground">
            {percentage
              ? `${percentage}% from previous analysis`
              : "No comparison available"}
          </p>
        </div>
      </div>
    </div>
  );
}