"use client";

import { BrainCircuit, AlertTriangle, TrendingUp, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface TrendItem {
  title: string;
  change: number;
}

interface Props {
  score: number;
  health: string;
  strengths: string[];
  weaknesses: string[];
  trends: TrendItem[];
}

export default function RepositoryInsightsPanel({
  score,
  health,
  strengths,
  weaknesses,
  trends,
}: Props) {
  return (
    <section className="rounded-3xl border border-border bg-card p-[1.075rem] shadow-sm">

      <div className="flex items-center gap-3">
        <BrainCircuit className="h-6 w-6 shrink-0 text-blue-400" />

        <div>
          <h2 className="text-lg font-semibold">
            AI Engineering Insights
          </h2>

          <p className="text-sm text-muted-foreground">
            Live repository intelligence
          </p>
        </div>
      </div>

      <div
        className="mt-6 grid items-stretch gap-4"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        }}
      >

        <div className="flex min-h-[200px] min-w-0 flex-col overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-background/40 to-background/40 p-5 transition-all duration-200 hover:border-emerald-500/40 hover:shadow-lg">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <TrendingUp className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="truncate font-medium leading-none">
                Overall Health
              </span>
            </div>

            <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-1 text-xs font-medium leading-none text-emerald-400">
              Health
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <p className="flex items-baseline gap-1.5 text-5xl font-black leading-none text-emerald-400">
              <span>{score}</span>
              <span className="text-lg font-semibold text-muted-foreground">
                /100
              </span>
            </p>

            <p className="mt-3 text-sm font-semibold text-emerald-400">
              {health}
            </p>
          </div>

          <p className="text-sm text-muted-foreground">
            Repository Health
          </p>
        </div>

        <div className="flex min-h-[200px] min-w-0 flex-col rounded-2xl border border-border bg-background/40 p-5 transition-all duration-200 hover:border-blue-500/30 hover:bg-muted/40 hover:shadow-lg">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <Zap className="h-4 w-4 shrink-0 text-yellow-400" />
              <span className="truncate font-medium leading-none">
                Top Strength
              </span>
            </div>

            <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs leading-none">
              AI
            </span>
          </div>

          <div className="mt-3 flex flex-1 items-center">
            <p className="overflow-auto break-words text-sm leading-6 text-muted-foreground">
              {strengths[0] ?? "No strengths detected"}
            </p>
          </div>
        </div>

        <div className="flex min-h-[200px] min-w-0 flex-col rounded-2xl border border-border bg-background/40 p-5 transition-all duration-200 hover:border-blue-500/30 hover:bg-muted/40 hover:shadow-lg">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
              <span className="truncate font-medium leading-none">
                Biggest Risk
              </span>
            </div>

            <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs leading-none">
              AI
            </span>
          </div>

          <div className="mt-3 flex flex-1 items-center">
            <p className="overflow-auto break-words text-sm leading-6 text-muted-foreground">
              {weaknesses[0] ?? "No critical issues"}
            </p>
          </div>
        </div>

        <div className="flex min-h-[200px] min-w-0 flex-col rounded-2xl border border-border bg-background/40 p-5 transition-all duration-200 hover:border-blue-500/30 hover:bg-muted/40 hover:shadow-lg">
          <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <TrendingUp className="h-4 w-4 shrink-0 text-blue-400" />
              <span className="truncate font-medium leading-none">Repository Trend</span>
            </div>

            <span className="shrink-0 rounded-full bg-muted px-2 py-1 text-xs leading-none">
              AI
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center space-y-2">
            {trends.map((item) => {
              const positive = item.change >= 0;

              return (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-2 rounded-lg bg-background/60 px-3 py-1.5"
                >
                  <span className="truncate text-sm text-foreground/80">
                    {item.title}
                  </span>

                  <span
                    className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold ${
                      positive
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {positive ? "+" : ""}
                    {item.change}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}