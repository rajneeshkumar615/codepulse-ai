"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Download,
  Search,
  Package,
  Brain,
  BarChart3,
  FileText,
  ChevronDown,
} from "lucide-react";

const nodes = [
  {
    title: "GitHub",
    subtitle: "Repository",
    icon: Globe,
  },
  {
    title: "Repository Sync",
    subtitle: "Metadata",
    icon: Download,
  },
  {
    title: "Static Scanner",
    subtitle: "Files",
    icon: Search,
  },
  {
    title: "Package Analysis",
    subtitle: "Dependencies",
    icon: Package,
  },
  {
    title: "Gemini AI",
    subtitle: "Engineering Intelligence",
    icon: Brain,
  },
  {
    title: "Metrics Engine",
    subtitle: "Repository Health",
    icon: BarChart3,
  },
  {
    title: "AI Report",
    subtitle: "Completed",
    icon: FileText,
  },
];

export default function AnalysisPipeline() {
  return (
    <section className="rounded-3xl border border-border bg-card p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          AI Analysis Pipeline
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Every repository passes through multiple engineering
          intelligence stages before generating the final report.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-7">
        {nodes.map((node, index) => {
          const Icon = node.icon;

          return (
            <motion.div
              key={node.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl border border-border bg-background p-5 hover:border-blue-500 transition">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                  <Icon className="h-6 w-6 text-blue-400" />
                </div>

                <h3 className="font-semibold">
                  {node.title}
                </h3>

                <p className="mt-2 text-xs text-muted-foreground">
                  {node.subtitle}
                </p>
              </div>

              {index !== nodes.length - 1 && (
                <div className="hidden xl:flex absolute -right-7 top-1/2 -translate-y-1/2">
                  <ChevronDown className="rotate-[-90deg] text-muted-foreground" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}