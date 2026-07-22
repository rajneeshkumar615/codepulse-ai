"use client";

import { motion } from "framer-motion";

interface Props {
  metrics: {
    maintainability: number;
    security: number;
    performance: number;
    architecture: number;
    documentation: number;
    testing: number;
  };
}

function color(score: number) {
  if (score >= 90) return "bg-emerald-500";
  if (score >= 75) return "bg-blue-500";
  if (score >= 60) return "bg-yellow-500";
  return "bg-red-500";
}

export default function EngineeringHeatmap({ metrics }: Props) {
  const data = [
    ["Maintainability", metrics.maintainability],
    ["Security", metrics.security],
    ["Performance", metrics.performance],
    ["Architecture", metrics.architecture],
    ["Documentation", metrics.documentation],
    ["Testing", metrics.testing],
  ];

  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight">
          Engineering Heatmap
        </h2>

        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
          Color intensity represents engineering quality across core dimensions.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {data.map(([name, value], index) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{
              scale: 1.03,
              y: -4,
            }}
            className="rounded-3xl border border-border bg-background/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-xl"
          >
            <div
              className={`mb-6 h-2.5 w-full rounded-full ${color(
                value as number
              )}`}
            />

            <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              {name}
            </h3>

            <div className="mt-4 flex items-end gap-2">
              <span className="text-4xl font-black">{value}</span>
              <span className="pb-1 text-sm text-muted-foreground">/100</span>
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Repository Quality
            </p>

            <span
              className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                (value as number) >= 90
                  ? "bg-emerald-500/10 text-emerald-400"
                  : (value as number) >= 75
                  ? "bg-blue-500/10 text-blue-400"
                  : (value as number) >= 60
                  ? "bg-yellow-500/10 text-yellow-400"
                  : "bg-red-500/10 text-red-400"
              }`}
            >
              {(value as number) >= 90
                ? "Excellent"
                : (value as number) >= 75
                ? "Good"
                : (value as number) >= 60
                ? "Fair"
                : "Needs Work"}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}