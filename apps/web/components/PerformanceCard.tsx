"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ChevronDown, Check } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animation";

interface PerformanceCardProps {
  items: string[];
}

export default function PerformanceCard({ items }: PerformanceCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-card p-6 transition-colors duration-300 hover:border-warning/40"
    >
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-warning/10 p-2 text-warning">
            <Zap size={18} />
          </div>
          <div>
            <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
              Performance Intelligence
            </h2>
            <p className="mt-0.5 text-xs text-foreground/50">
              AI analysis of repository performance characteristics
            </p>
          </div>
        </div>
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown size={18} className="text-foreground/40" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-5 space-y-2.5"
            >
              {items?.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex gap-3 rounded-xl border border-border bg-background/40 p-3.5"
                >
                  <Check size={16} className="mt-0.5 shrink-0 text-warning" />
                  <p className="text-sm leading-6 text-foreground/70">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
