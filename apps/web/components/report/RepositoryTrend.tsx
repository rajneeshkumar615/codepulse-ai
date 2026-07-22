"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";

interface TrendItem {
  title: string;
  change: number;
}

interface RepositoryTrendProps {
  items: TrendItem[];
}

export default function RepositoryTrend({
  items,
}: RepositoryTrendProps) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight">
          Repository Trend
        </h2>

        <p className="mt-2 max-w-xl text-[15px] leading-6 text-muted-foreground">
          Compare repository quality across analysis runs.
        </p>
      </div>

      <div className="mb-6 rounded-xl border border-border bg-muted/30 p-4.5">
        <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
          Repository Trend
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          {items.filter((i) => i.change > 0).length} Improving
        </h3>

        <p className="mt-1.5 text-[15px] text-muted-foreground">
          Engineering metrics compared with the previous analysis.
        </p>
      </div>

      <div className="space-y-3.5">
        {items.map((item) => {
          const positive = item.change >= 0;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-xl border border-border bg-background/40 p-4 transition-colors duration-200 hover:border-border/80"
            >
              <span className="text-[15px] font-medium">{item.title}</span>

              <span
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-[15px] font-semibold ${
                  positive
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                {positive ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowDownRight className="h-4 w-4" />
                )}

                {positive ? "+" : ""}
                {item.change}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}