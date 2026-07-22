"use client";

import { motion } from "framer-motion";
import { Sparkles, BrainCircuit, CheckCircle2 } from "lucide-react";

interface Props {
  summary: string;
}

export default function ExecutiveSummaryCard({ summary }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl border border-border bg-card p-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,.08),transparent_45%)]" />

      <div className="relative z-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-indigo-500/10 p-4">
              <BrainCircuit className="h-7 w-7 text-indigo-500" />
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Executive Summary
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                AI-generated engineering overview of the repository.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background/50 px-5 py-3">
            <div className="flex items-center gap-2 text-indigo-500">
              <Sparkles className="h-4 w-4" />

              <span className="text-xs font-semibold uppercase tracking-widest">
                AI Summary
              </span>
            </div>

            <p className="mt-2 text-sm text-muted-foreground">
              Generated from the latest repository analysis.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-background/40 p-6">
          <p className="text-[15px] leading-8 text-foreground/80">
            {summary}
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-500" />

            <div>
              <h3 className="font-semibold">
                Engineering Insight
              </h3>

              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                This summary combines architecture, maintainability,
                security, performance, and repository structure into a
                concise overview so developers can quickly understand the
                current engineering state before reviewing detailed sections.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}