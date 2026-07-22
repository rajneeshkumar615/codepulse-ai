"use client";

import { motion } from "framer-motion";
import {
  CircleCheck,
  CircleX,
  Lightbulb,
} from "lucide-react";
import {
  fadeInUp,
  staggerContainer,
} from "@/lib/animation";

interface InsightListCardProps {
  title: string;
  items: string[];
}

const ICON_MAP: Record<
  string,
  {
    icon: React.ElementType;
    color: string;
    badge: string;
  }
> = {
  Strengths: {
    icon: CircleCheck,
    color: "text-success",
    badge: "bg-success/10 text-success border-success/20",
  },
  Weaknesses: {
    icon: CircleX,
    color: "text-danger",
    badge: "bg-danger/10 text-danger border-danger/20",
  },
  Recommendations: {
    icon: Lightbulb,
    color: "text-info",
    badge: "bg-info/10 text-info border-info/20",
  },
};

export default function InsightListCard({
  title,
  items,
}: InsightListCardProps) {
  if (!items?.length) return null;

  const config =
    ICON_MAP[title] ?? {
      icon: Lightbulb,
      color: "text-foreground/60",
      badge:
        "bg-background text-foreground border-border",
    };

  const Icon = config.icon;

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -3 }}
      transition={{
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group mt-4 first:mt-0 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-info/30"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
            {title}
          </h3>

          <p className="mt-1 text-sm text-foreground/50">
            {title === "Strengths" &&
              "Positive engineering characteristics"}

            {title === "Weaknesses" &&
              "Areas requiring engineering attention"}

            {title === "Recommendations" &&
              "Suggested improvements from AI analysis"}
          </p>
        </div>

        <span
          className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${config.badge}`}
        >
          {items.length}
        </span>
      </div>

      {/* Items */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-6 space-y-3"
      >
        {items.map((item: any, index: number) => (
          <motion.div
            key={index}
            variants={fadeInUp}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.2 }}
            className="flex gap-3 rounded-xl border border-border bg-background/40 px-4 py-3 transition-all duration-300 hover:border-foreground/20 hover:bg-background/70"
          >
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background ${config.color}`}
            >
              <Icon size={16} />
            </div>

            <p className="flex-1 text-sm leading-6 text-foreground/70">
              {typeof item === "string"
                ? item
                : item.title || item.description || JSON.stringify(item)}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
