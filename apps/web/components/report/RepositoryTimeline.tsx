"use client";

import { motion } from "framer-motion";
import {
  Globe,
  GitBranch,
  Search,
  BrainCircuit,
  FileText,
  CheckCircle2,
} from "lucide-react";

interface TimelineItem {
  title: string;
  subtitle: string;
  time: string;
  icon: React.ElementType;
}

interface RepositoryTimelineProps {
  importedAt: string;
  syncedAt: string;
  analyzedAt: string;
}

export default function RepositoryTimeline({
  importedAt,
  syncedAt,
  analyzedAt,
}: RepositoryTimelineProps) {
  const timeline: TimelineItem[] = [
    {
      title: "Repository Imported",
      subtitle: "Repository linked to CodePulse AI.",
      time: new Date(importedAt).toLocaleString(),
      icon: Globe,
    },
    {
      title: "Repository Synced",
      subtitle: "Branches and metadata synchronized.",
      time: new Date(syncedAt).toLocaleString(),
      icon: GitBranch,
    },
    {
      title: "Repository Analysis",
      subtitle: "Source code scanned and engineering metrics generated.",
      time: new Date(analyzedAt).toLocaleString(),
      icon: Search,
    },
    {
      title: "AI Intelligence",
      subtitle: "AI evaluated architecture, risks, health and recommendations.",
      time: new Date(analyzedAt).toLocaleString(),
      icon: BrainCircuit,
    },
    {
      title: "Engineering Report",
      subtitle: "Final repository intelligence report generated.",
      time: new Date(analyzedAt).toLocaleString(),
      icon: FileText,
    },
  ];

  return (
    <section className="rounded-3xl border border-border bg-card p-8 shadow-sm">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">
          Repository Timeline
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Every repository follows this engineering lifecycle before the final
          AI report is produced.
        </p>
      </div>

      <div className="relative ml-5 border-l-2 border-blue-500/20">
        {timeline.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.45,
              }}
              className="relative mb-10 ml-10"
            >
              <span className="absolute -left-[58px] flex h-11 w-11 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 shadow-lg">
                <Icon className="h-5 w-5 text-blue-400" />
              </span>

              <div className="rounded-2xl border border-border bg-background/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-background/70 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{item.title}</h3>

                  <span className="flex items-center gap-1 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
                    <CheckCircle2 className="h-4 w-4" />
                    {item.time}
                  </span>
                </div>

                <p className="mt-3 leading-7 text-sm text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}