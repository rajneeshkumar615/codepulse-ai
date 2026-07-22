"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  ArrowRight,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { fadeInUp } from "@/lib/animation";

export default function EmptyRepositories() {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden rounded-3xl border border-border bg-card/60 p-12 backdrop-blur-xl"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-info/10 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">

        <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-info/20 bg-info/10">
          <Globe size={46} className="text-info" />
        </div>

        <div className="mt-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            No Repositories Yet
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-foreground/60">
            Import your first GitHub repository to unlock AI-powered
            engineering insights, architecture analysis, repository health,
            and automated recommendations.
          </p>
        </div>

        {/* Feature Pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            "Engineering Score",
            "Architecture Analysis",
            "Security Scan",
            "Performance Insights",
            "AI Recommendations",
          ].map((item) => (
            <div
              key={item}
              className="rounded-full border border-border bg-background/50 px-4 py-2 text-xs text-foreground/70"
            >
              {item}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link href="/dashboard#import">
            <button className="inline-flex items-center gap-2 rounded-xl bg-info px-6 py-3 font-medium text-white transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-info/20">
              <Sparkles size={18} />
              Import Repository
              <ArrowRight size={16} />
            </button>
          </Link>

          <button className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/40 px-6 py-3 transition-all duration-300 hover:border-info/30">
            <BookOpen size={18} />
            Documentation
          </button>

        </div>

      </div>
    </motion.div>
  );
}