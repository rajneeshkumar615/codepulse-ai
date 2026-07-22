"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Globe,
  FolderGit2,
  BrainCircuit,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

interface DashboardHeroProps {
  repositories: number;
  averageScore: number;
  reports: number;
}

export default function DashboardHero({
  repositories,
  averageScore,
  reports,
}: DashboardHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [-80, 80, -80],
            y: [-30, 30, -30],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute -top-24 left-1/3 h-72 w-72 rounded-full bg-info/15 blur-[110px]"
        />

        <motion.div
          animate={{
            x: [60, -60, 60],
            y: [20, -20, 20],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-0 right-20 h-64 w-64 rounded-full bg-success/10 blur-[120px]"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-10 p-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-info/20 bg-info/10 px-3 py-1 text-xs font-semibold text-info">
              <Sparkles size={14} />
              AI Powered Developer Intelligence
            </span>

            <h1 className="mt-6 text-5xl font-bold tracking-tight">
              Engineering Dashboard
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-foreground/60">
              Analyze GitHub repositories, monitor engineering quality,
              detect risks and generate AI-powered repository insights.
            </p>
          </motion.div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#import"
              className="inline-flex items-center gap-2 rounded-xl bg-info px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              <Globe size={18} />
              Import Repository
            </Link>

            <button className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition hover:bg-background">
              View Reports
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="grid w-full max-w-sm grid-cols-2 gap-4"
        >
          <Metric
            icon={<FolderGit2 size={18} />}
            label="Repositories"
            value={repositories}
          />

          <Metric
            icon={<BrainCircuit size={18} />}
            label="Average Score"
            value={`${averageScore}/100`}
          />

          <Metric
            icon={<Sparkles size={18} />}
            label="AI Reports"
            value={reports}
          />

          <Metric
            icon={<Globe size={18} />}
            label="Status"
            value="Ready"
          />
        </motion.div>
      </div>
    </section>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-border bg-background/40 p-5 backdrop-blur"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-info/10 text-info">
        {icon}
      </div>

      <p className="text-xs uppercase tracking-wider text-foreground/40">
        {label}
      </p>

      <h3 className="mt-2 text-2xl font-bold">
        {value}
      </h3>
    </motion.div>
  );
}