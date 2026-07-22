"use client";

import React from "react";
import { Globe, Star, GitFork, Code2, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animation";

interface RepositoryHeaderProps {
  project: any;
}

export default function RepositoryHeader({
  project,
}: RepositoryHeaderProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      className="relative overflow-hidden rounded-2xl p-[1px]"
    >
      {/* Animated border */}
      <div
        className="absolute inset-0 rounded-2xl opacity-40 animate-border-rotate"
        style={{
          background:
            "conic-gradient(from var(--angle), transparent 0%, #3B82F6 15%, transparent 30%, transparent 100%)",
        }}
      />

      <div className="relative rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-xl lg:p-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-3">
            <div>
              <h1 className="font-display truncate text-2xl font-semibold tracking-tight text-foreground lg:text-3xl">
                {project?.name}
              </h1>

              <p className="mt-1.5 text-sm text-foreground/50">
                Repository Intelligence Report
              </p>
            </div>

            <a
              href={project?.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-info transition-colors hover:text-info/80"
            >
              <Globe size={15} />

              <span className="font-mono text-[13px]">
                {project?.githubUrl}
              </span>
            </a>

            {project?.description && (
              <p className="max-w-2xl text-sm leading-relaxed text-foreground/60">
                {project.description}
              </p>
            )}

            {project?.lastAnalyzedAt && (
              <div className="flex items-center gap-1.5 pt-1 text-xs text-foreground/40">
                <Clock size={12} />

                <span>
                  Last analyzed{" "}
                  <span className="font-mono">
                    {project.lastAnalyzedAt}
                  </span>
                </span>
              </div>
            )}
          </div>

          <div className="grid shrink-0 grid-cols-3 gap-3">
            <StatChip
              icon={<Star size={16} />}
              label="Stars"
              value={project?.stars ?? 0}
              iconClass="text-warning"
            />

            <StatChip
              icon={<GitFork size={16} />}
              label="Forks"
              value={project?.forks ?? 0}
              iconClass="text-info"
            />

            <StatChip
              icon={<Code2 size={16} />}
              label="Language"
              value={project?.language || "—"}
              iconClass="text-success"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface StatChipProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  iconClass: string;
}

function StatChip({
  icon,
  label,
  value,
  iconClass,
}: StatChipProps) {
  return (
    <div className="min-w-[104px] rounded-xl border border-border bg-background/40 px-4 py-3 transition-colors duration-300 hover:border-foreground/20">
      <div className={`mb-1 ${iconClass}`}>{icon}</div>

      <p className="mt-2 text-[11px] uppercase tracking-wide text-foreground/40">
        {label}
      </p>

      <h3 className="mt-0.5 font-mono text-lg font-semibold text-foreground">
        {value}
      </h3>
    </div>
  );
}