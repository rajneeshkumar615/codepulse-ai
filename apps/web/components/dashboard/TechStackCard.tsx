"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animation";

interface Props {
  analysis: any;
}

export default function TechStackCard({ analysis }: Props) {
  const stack = [
    { label: "Framework", value: analysis?.framework },
    { label: "Language", value: analysis?.language },
    { label: "Package Manager", value: analysis?.packageManager },
    { label: "Testing", value: analysis?.testing },
    { label: "Styling", value: analysis?.styling },
    { label: "Deployment", value: analysis?.deployment },
    { label: "Linting", value: analysis?.linting },
  ].filter((item) => item.value);

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="rounded-2xl border border-border bg-card p-6"
    >
      <div className="flex items-center gap-2">
        <Layers size={16} className="text-info" />
        <h3 className="font-display text-base font-semibold tracking-tight text-foreground">
          Technology Stack
        </h3>
      </div>
      <p className="mt-1 text-sm text-foreground/50">
        Detected tools and dependencies
      </p>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-5 flex flex-wrap gap-2"
      >
        {stack.map((item) => (
          <motion.span
            key={item.label}
            variants={fadeInUp}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/40 px-3 py-1.5 text-xs transition-colors duration-300 hover:border-foreground/20"
          >
            <span className="text-foreground/40">{item.label}</span>
            <span className="font-mono text-foreground">{item.value}</span>
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
}
