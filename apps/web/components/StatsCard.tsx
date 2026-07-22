"use client";

import { motion } from "framer-motion";
import {
  FolderGit2,
  Brain,
  FileBarChart2,
  TrendingUp,
  LucideIcon,
} from "lucide-react";

interface Props {
  title: string;
  value: string | number;
}

const icons: Record<string, LucideIcon> = {
  Repositories: FolderGit2,
  "Average AI Score": Brain,
  "AI Reports": FileBarChart2,
};

export default function StatsCard({
  title,
  value,
}: Props) {
  const Icon = icons[title] || TrendingUp;

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-6 backdrop-blur-xl"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 bg-gradient-to-br from-info/10 via-transparent to-cyan-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground/40">
            {title}
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight">
            {value}
          </h2>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-500">
            <TrendingUp size={14} />
            Healthy
          </div>

        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-info/10 text-info transition group-hover:rotate-6 group-hover:scale-110">
          <Icon size={24} />
        </div>

      </div>

      <div className="mt-6 h-1 overflow-hidden rounded-full bg-border">

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80%" }}
          transition={{
            duration: 1,
          }}
          className="h-full rounded-full bg-info"
        />

      </div>

    </motion.div>
  );
}