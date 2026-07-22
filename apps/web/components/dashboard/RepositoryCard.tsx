"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  RefreshCw,
  Brain,
  Trash2,
  ArrowRight,
  Star,
  GitFork,
  Activity,
  Loader2,
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  githubUrl?: string;
  description?: string;
}

interface Props {
  project: Project;
  score?: number;
  actionLoading?: "sync" | "analyze" | "delete" | "";
  onSync: () => void;
  onAnalyze: () => void;
  onDelete: () => void;
}

export default function RepositoryCard({
  project,
  score,
  actionLoading = "",
  onSync,
  onAnalyze,
  onDelete,
}: Props) {
  const loading = actionLoading !== "";

  const scoreColor =
    score === undefined
      ? "text-slate-400"
      : score >= 85
      ? "text-success"
      : score >= 70
      ? "text-info"
      : score >= 50
      ? "text-warning"
      : "text-danger";

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-info/5 via-transparent to-success/5" />

      <div className="relative p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

          {/* Repository Info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-info/10 p-3 text-info">
                <Globe size={20} />
              </div>

              <div className="min-w-0">
                <h2 className="truncate font-display text-xl font-semibold text-foreground">
                  {project.name}
                </h2>

                <p className="text-xs uppercase tracking-[0.2em] text-foreground/40">
                  Repository
                </p>
              </div>
            </div>

            {project.githubUrl && (
              <p className="mt-5 break-all font-mono text-sm text-foreground/60">
                {project.githubUrl}
              </p>
            )}

            {project.description && (
              <p className="mt-4 text-sm leading-7 text-foreground/70">
                {project.description}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-foreground/60">
                <Star size={12} className="mr-1 inline" />
                GitHub
              </span>

              <span className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-foreground/60">
                <GitFork size={12} className="mr-1 inline" />
                Synced
              </span>

              <span className="rounded-full border border-border bg-background/50 px-3 py-1 text-xs text-foreground/60">
                <Activity size={12} className="mr-1 inline" />
                AI Ready
              </span>
            </div>
          </div>


          {/* Score */}
          <div className="flex flex-col items-center rounded-2xl border border-border bg-background/40 px-7 py-6">
            <span className="text-[11px] uppercase tracking-widest text-foreground/40">
              AI SCORE
            </span>

            <span className={`mt-2 font-mono text-5xl font-bold ${scoreColor}`}>
              {typeof score === "number" ? score : "--"}
            </span>

            <span className="mt-1 text-xs text-foreground/40">
              /100
            </span>
          </div>
        </div>


        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">

          {/* Sync */}
          <button
            disabled={loading}
            onClick={onSync}
            className="inline-flex items-center gap-2 rounded-xl border border-info/30 bg-info/10 px-5 py-3 text-sm font-medium text-info transition hover:bg-info/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {actionLoading === "sync" ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <RefreshCw size={16} />
            )}
            Sync
          </button>


          {/* Analyze */}
          <button
            disabled={loading}
            onClick={onAnalyze}
            className="inline-flex items-center gap-2 rounded-xl border border-success/30 bg-success/10 px-5 py-3 text-sm font-medium text-success transition hover:bg-success/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {actionLoading === "analyze" ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Brain size={16} />
            )}
            Analyze
          </button>


          {/* View Report */}
          <Link
            href={`/dashboard/projects/${project.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-warning/30 bg-warning/10 px-5 py-3 text-sm font-medium text-warning transition hover:bg-warning/20"
          >
            View Report
            <ArrowRight size={16} />
          </Link>


          {/* Delete */}
          <button
            disabled={loading}
            onClick={onDelete}
            className="inline-flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/10 px-5 py-3 text-sm font-medium text-danger transition hover:bg-danger/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {actionLoading === "delete" ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Trash2 size={16} />
            )}
            Delete
          </button>

        </div>
      </div>
    </motion.div>
  );
}