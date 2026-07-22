"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  TrendingUp,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

interface Props {
  summary: string;
  score: number;
  health: string;
}

export default function AIExecutiveSummary({
  summary,
  score,
  health,
}: Props) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-8">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.08),transparent_45%)]" />

      <div className="relative z-10">

        <div className="flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10">
            <BrainCircuit className="h-6 w-6 text-blue-400" />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              AI Executive Summary
            </h2>

            <p className="text-sm text-muted-foreground">
              Engineering overview generated from repository analysis
            </p>
          </div>

        </div>

        <motion.p
          initial={{ opacity:0,y:10 }}
          whileInView={{ opacity:1,y:0 }}
          transition={{ duration:.5 }}
          className="mt-8 leading-8 text-[15px] text-foreground/80"
        >
          {summary}
        </motion.p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">

          <div className="rounded-2xl border border-border bg-background/40 p-5">

            <TrendingUp className="mb-3 h-6 w-6 text-emerald-400"/>

            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Overall Score
            </p>

            <p className="mt-2 text-3xl font-bold">
              {score}/100
            </p>

          </div>

          <div className="rounded-2xl border border-border bg-background/40 p-5">

            <ShieldAlert className="mb-3 h-6 w-6 text-blue-400"/>

            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Repository Health
            </p>

            <p className="mt-2 text-2xl font-semibold">
              {health}
            </p>

          </div>

          <div className="rounded-2xl border border-border bg-background/40 p-5">

            <Sparkles className="mb-3 h-6 w-6 text-yellow-400"/>

            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              AI Confidence
            </p>

            <p className="mt-2 text-3xl font-bold">
              98%
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}