"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animation";

interface ReportStatCardProps {
  title: string;
  value: string | number;
}

export default function ReportStatCard({
  title,
  value,
}: ReportStatCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      className="rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20"
    >
      <p className="text-[11px] uppercase tracking-wide text-foreground/40">
        {title}
      </p>

      <p className="mt-1 truncate font-mono text-lg font-semibold text-foreground">
        {value || "--"}
      </p>
    </motion.div>
  );
}