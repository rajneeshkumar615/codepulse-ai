"use client";

import { motion } from "framer-motion";
import {
  Globe,
  FolderSync,
  ScanSearch,
  Boxes,
  BrainCircuit,
  FileText,
  CheckCircle2,
} from "lucide-react";

interface PipelineStep {
  title: string;
  description: string;
  icon: React.ElementType;
}

const steps: PipelineStep[] = [
  {
    title: "GitHub Repository",
    description: "Repository imported from GitHub.",
    icon: Globe,
  },
  {
    title: "Repository Sync",
    description: "Repository metadata and branches synchronized.",
    icon: FolderSync,
  },
  {
    title: "Repository Scanner",
    description: "Static analysis and repository inspection.",
    icon: ScanSearch,
  },
  {
    title: "Context Builder",
    description: "Builds engineering context for AI.",
    icon: Boxes,
  },
  {
    title: "AI Intelligence",
    description: "LLM evaluates repository quality.",
    icon: BrainCircuit,
  },
  {
    title: "Engineering Report",
    description: "Repository intelligence report generated.",
    icon: FileText,
  },
];

export default function AIAnalysisPipeline() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.08),transparent_45%)]" />

      <div className="relative z-10">
        <div className="mb-10">
          <h2 className="text-2xl font-bold">
            AI Analysis Pipeline
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Every repository passes through multiple engineering stages before
            AI generates the final intelligence report.
          </p>
        </div>

        <div className="flex flex-col gap-8">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.5,
                }}
                className="relative"
              >
                <div className="flex items-start gap-5">

                  <div className="relative">

                    <motion.div
                      whileHover={{
                        scale: 1.08,
                      }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10"
                    >
                      <Icon className="h-8 w-8 text-blue-400" />
                    </motion.div>

                    {index !== steps.length - 1 && (
                      <div className="absolute left-1/2 top-16 h-12 w-px -translate-x-1/2 bg-border" />
                    )}
                  </div>

                  <div className="flex-1 rounded-2xl border border-border bg-background/40 p-5 transition-all duration-300 hover:border-blue-500/30 hover:bg-background/70">

                    <div className="flex items-center justify-between">

                      <h3 className="text-lg font-semibold">
                        {step.title}
                      </h3>

                      <span className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                        <CheckCircle2 size={14} />
                        Completed
                      </span>

                    </div>

                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      {step.description}
                    </p>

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