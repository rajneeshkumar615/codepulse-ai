"use client";

import { motion } from "framer-motion";
import {
  History,
  Calendar,
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  Sparkles,
} from "lucide-react";

interface HistoryItem {
  id: string;
  createdAt: string;
  aiReport: {
    score: number;
    health?: string;
  };
}

interface Props {
  history: HistoryItem[];
}

function healthColor(health?: string) {
  switch ((health ?? "").toLowerCase()) {
    case "excellent":
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/20";

    case "good":
      return "bg-blue-500/15 text-blue-400 border-blue-500/20";

    case "needs attention":
      return "bg-yellow-500/15 text-yellow-400 border-yellow-500/20";

    default:
      return "bg-red-500/15 text-red-400 border-red-500/20";
  }
}

export default function AnalysisHistory({
  history,
}: Props) {
  if (!history.length) {
    return (
      <section className="rounded-3xl border border-border bg-card p-10 text-center">
        <History className="mx-auto h-10 w-10 text-muted-foreground" />

        <h2 className="mt-4 text-xl font-semibold">
          Analysis History
        </h2>

        <p className="mt-2 text-muted-foreground">
          No previous analyses found.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-8">

      <div className="flex items-center gap-3">

        <div className="rounded-xl bg-blue-500/10 p-3">
          <History className="h-5 w-5 text-blue-400" />
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            Analysis Timeline
          </h2>

          <p className="text-sm text-muted-foreground">
            Repository intelligence evolution
          </p>
        </div>

      </div>

      <div className="relative mt-10">

        <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border" />

        <div className="space-y-8">

          {history.map((item, index) => {
            const previous =
              history[index + 1]?.aiReport?.score;

            const delta =
              previous === undefined
                ? null
                : item.aiReport.score - previous;

            return (
              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
                className="relative pl-14"
              >
                <div className="absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10">
                  <Sparkles className="h-4 w-4 text-blue-400" />
                </div>

                <div className="rounded-3xl border border-border bg-background/40 p-6 transition-all duration-300 hover:border-blue-500/30 hover:shadow-xl">

                  <div className="flex flex-wrap items-start justify-between gap-6">

                    <div>

                      <div className="flex items-center gap-2">

                        <Calendar className="h-4 w-4 text-blue-400" />

                        <span className="font-semibold">
                          {new Date(
                            item.createdAt
                          ).toLocaleString()}
                        </span>

                      </div>

                      <div className="mt-4 flex items-center gap-3">

                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${healthColor(
                            item.aiReport.health
                          )}`}
                        >
                          <ShieldCheck className="mr-1 inline h-3.5 w-3.5" />
                          {item.aiReport.health ?? "Healthy"}
                        </span>

                      </div>

                    </div>

                    <div className="text-right">

                      <p className="text-xs uppercase tracking-widest text-muted-foreground">
                        Engineering Score
                      </p>

                      <p className="mt-2 text-5xl font-black">
                        {item.aiReport.score}
                      </p>

                      {delta !== null && (
                        <div
                          className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                            delta >= 0
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-red-500/15 text-red-400"
                          }`}
                        >
                          {delta >= 0 ? (
                            <TrendingUp className="h-3.5 w-3.5" />
                          ) : (
                            <TrendingDown className="h-3.5 w-3.5" />
                          )}

                          {delta >= 0 ? "+" : ""}
                          {delta}
                        </div>
                      )}

                    </div>

                  </div>

                </div>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}