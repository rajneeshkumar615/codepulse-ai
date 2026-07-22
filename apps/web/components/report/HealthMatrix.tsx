"use client";

import { motion } from "framer-motion";

interface Metric {
  name: string;
  value: number;
}

interface HealthMatrixProps {
  metrics: Metric[];
}

function getColor(score: number) {
  if (score >= 90) return "bg-emerald-500";
  if (score >= 75) return "bg-blue-500";
  if (score >= 60) return "bg-yellow-500";
  return "bg-red-500";
}

function getLabel(score: number) {
  if (score >= 90) return "Excellent";
  if (score >= 75) return "Good";
  if (score >= 60) return "Fair";
  return "Needs Work";
}

export default function HealthMatrix({
  metrics,
}: HealthMatrixProps) {
  return (
    <section
      className="rounded-3xl border border-border bg-gradient-to-br from-card to-muted/20 p-8 sm:p-8"
      style={{ paddingBottom:  "calc(1.5rem + 1px)" }}
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold">
          Repository Health Matrix
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Hover each engineering dimension to inspect repository quality.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <motion.div
            key={metric.name}
            whileHover={{
              scale: 1.02,
              y: -3,
            }}
            className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-background/40 p-5 transition-all duration-300 hover:border-blue-500/30 hover:bg-muted/40 hover:shadow-xl"
          >
            <div className="flex min-w-0 items-center justify-between gap-2">
              <span className="min-w-0 break-words text-[11px] font-semibold leading-snug text-muted-foreground sm:text-xs">
                {metric.name}
              </span>

              <span className="shrink-0 whitespace-nowrap rounded-full bg-muted px-2 py-0.5 text-[9px] leading-none sm:text-[10px]">
                {getLabel(metric.value)}
              </span>
            </div>

            <div className="mt-3.5 flex items-baseline gap-1">
              <span className="text-2xl font-black tracking-tight sm:text-3xl">
                {metric.value}
              </span>
              <span className="text-xs font-normal text-muted-foreground">
                /100
              </span>
            </div>

            <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${metric.value}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`h-full rounded-full ${getColor(metric.value)}`}
              />
            </div>

            <p className="mt-auto pt-3.5 truncate text-[11px] text-muted-foreground sm:text-xs">
              Repository Quality
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}