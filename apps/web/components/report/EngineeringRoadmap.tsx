"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Target,
  Zap,
  Wrench,
  Sparkles,
  AlertCircle,
} from "lucide-react";

interface Recommendation {
  title: string;
  priority: string;
  effort: string;
  expectedOutcome: string;
  reason: string;
  impact: string;
}

interface EngineeringRoadmapProps {
  recommendations: Recommendation[];
}

function priorityColor(priority?: string) {
  switch ((priority ?? "Medium").toLowerCase()) {
    case "critical":
      return "bg-red-500/15 text-red-400 border-red-500/30";

    case "high":
      return "bg-orange-500/15 text-orange-400 border-orange-500/30";

    case "medium":
      return "bg-blue-500/15 text-blue-400 border-blue-500/30";

    default:
      return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
  }
}

export default function EngineeringRoadmap({
  recommendations,
}: EngineeringRoadmapProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-8">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.08),transparent_45%)]" />

      <div className="relative z-10">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

          <div>

            <h2 className="text-3xl font-bold">
              Engineering Roadmap
            </h2>

            <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
              AI prioritized engineering implementation plan generated from
              repository analysis.
            </p>

          </div>

          <div className="rounded-xl border border-border bg-background/60 px-5 py-3">

            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Tasks
            </p>

            <p className="mt-1 text-3xl font-bold">
              {recommendations.length}
            </p>

          </div>

        </div>

        <div className="mt-10 space-y-6">

          {recommendations.map((item: any, index) => {
            const recommendation =
              typeof item === "string"
                ? {
                    title: item,
                    priority: "Medium",
                    effort: "Medium",
                    expectedOutcome: "",
                    reason: "",
                    impact: "",
                  }
                : {
                    title: item.title ?? "Recommendation",
                    priority: item.priority ?? "Medium",
                    effort: item.effort ?? "Medium",
                    expectedOutcome:
                      item.expectedOutcome ??
                      item.outcome ??
                      item.description ??
                      "",
                    reason:
                      item.reason ??
                      item.description ??
                      "",
                    impact:
                      item.impact ??
                      "Improves repository quality",
                  };

            return (

            <motion.div
              key={`${recommendation.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
              }}
            >

              <div className="rounded-3xl border border-border bg-background/40 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/10">

                <div className="grid gap-6 lg:grid-cols-[1fr_280px]">

                  <div>

                    <div className="flex flex-wrap items-center gap-3">

                      <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-400">
                        STEP {(index + 1).toString().padStart(2, "0")}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${priorityColor(
                          recommendation.priority ?? "medium"
                        )}`}
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        {recommendation.priority}
                      </span>

                      <span className="rounded-full border border-border px-3 py-1 text-xs">
                        🛠 {recommendation.effort}
                      </span>

                    </div>

                    <h3 className="mt-5 text-2xl font-bold">
                      {recommendation.title}
                    </h3>

                  </div>

                  <div className="flex h-full flex-col justify-center rounded-2xl border border-border bg-card/70 p-6">

                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Expected Impact
                    </p>

                    <p className="mt-4 text-lg font-semibold leading-7">
                      {recommendation.impact}
                    </p>

                  </div>

                </div>

                <div className="mt-8 grid gap-6 xl:grid-cols-2">

                  <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">

                    <div className="flex items-center gap-2">

                      <Target className="h-5 w-5 text-blue-400" />

                      <h4 className="font-semibold">
                        Why AI recommends this
                      </h4>

                    </div>

                    <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
                      {recommendation.reason}
                    </p>

                  </div>

                  <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">

                    <div className="flex items-center gap-2">

                      <Sparkles className="h-5 w-5 text-emerald-400" />

                      <h4 className="font-semibold">
                        Expected Outcome
                      </h4>

                    </div>

                    <p className="mt-3 text-[15px] leading-8 text-muted-foreground">
                      {recommendation.expectedOutcome}
                    </p>

                  </div>

                </div>

                <div className="mt-6 rounded-2xl border border-border bg-card p-5">

                  <div className="flex items-center gap-2">

                    <Wrench className="h-5 w-5 text-orange-400" />

                    <h4 className="font-semibold">
                      Engineering Effort
                    </h4>

                  </div>

                  <div className="mt-5 h-2 rounded-full bg-muted">
                    <div
                      className={`h-2 rounded-full ${
                        recommendation.effort === "High"
                          ? "w-full bg-red-500"
                          : recommendation.effort === "Medium"
                          ? "w-2/3 bg-yellow-500"
                          : "w-1/3 bg-emerald-500"
                      }`}
                    />
                  </div>

                  <p className="mt-4 text-lg font-semibold">
                    {recommendation.effort}
                  </p>

                </div>

              </div>

              {index !== recommendations.length - 1 && (

                <div className="my-8 border-t border-dashed border-border" />

              )}

            </motion.div>
            );
          })}

        </div>

        <div className="mt-10 rounded-2xl border border-blue-500/20 bg-blue-500/5 p-8">

          <div className="flex items-center gap-3">

            <Zap className="mt-1 h-6 w-6 text-blue-400" />

            <div>

              <h3 className="font-semibold">
                AI Implementation Strategy
              </h3>

              <p className="mt-2 text-[15px] leading-8 text-muted-foreground">
                Complete roadmap items from top to bottom. Higher-priority
                recommendations have the greatest impact on repository quality,
                engineering health, maintainability, and long-term scalability.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}