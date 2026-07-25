 "use client";

import { motion } from "framer-motion";
import ExportMenu from "./ExportMenu";
import {
  Globe,
  Lock,
  Star,
  GitBranch,
  Activity,
  RefreshCw,
  Download,
  Share2,
  CheckCircle2,
} from "lucide-react";

interface RepositoryHeroProps {
  repositoryName: string;
  owner: string;

  language: string;
  framework: string;

  stars: number;
  branch: string;

  visibility: "Public" | "Private";

  overallScore: number;

  repositoryHealth:
    | "Excellent"
    | "Good"
    | "Needs Attention"
    | "Critical";

  analysisStatus:
    | "Completed"
    | "Running"
    | "Failed";

  lastAnalyzed?: string | Date;

  repositoryUrl: string;

  onAnalyzeAgain: () => void;
  isAnalyzing: boolean;

  onExportJson: () => void;
  onExportMarkdown: () => void;
  onExportPdf: () => void;

  onShare: () => void;
}

function scoreColor(score: number) {
  if (score >= 90) return "text-emerald-400";
  if (score >= 75) return "text-green-400";
  if (score >= 60) return "text-yellow-400";
  return "text-red-400";
}

function healthStyle(status: string) {
  switch (status) {
    case "Excellent":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";

    case "Good":
      return "border-green-500/30 bg-green-500/10 text-green-400";

    case "Needs Attention":
      return "border-yellow-500/30 bg-yellow-500/10 text-yellow-400";

    default:
      return "border-red-500/30 bg-red-500/10 text-red-400";
  }
}

function healthDotColor(status: string) {
  switch (status) {
    case "Excellent":
      return "bg-emerald-400";
    case "Good":
      return "bg-green-400";
    case "Needs Attention":
      return "bg-yellow-400";
    default:
      return "bg-red-400";
  }
}

function timeAgo(date: Date) {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} min${minutes === 1 ? "" : "s"} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

  const days = Math.floor(hours / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export default function RepositoryHero({
  repositoryName,
  owner,
  language,
  framework,
  stars,
  branch,
  visibility,
  overallScore,
  repositoryHealth,
  analysisStatus,
  lastAnalyzed,
  repositoryUrl,

  onAnalyzeAgain,
  isAnalyzing,

  onExportJson,
  onExportMarkdown,
  onExportPdf,

  onShare,
}: RepositoryHeroProps) {
  const analyzedDate =
    lastAnalyzed
      ? lastAnalyzed instanceof Date
        ? lastAnalyzed
        : new Date(lastAnalyzed)
      : null;

  const validAnalyzedDate =
    analyzedDate && !isNaN(analyzedDate.getTime())
      ? analyzedDate
      : null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-card via-card to-muted/20 shadow-xl p-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.08),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(16,185,129,.06),transparent_45%)]" />

      <div className="relative z-10">

        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">

          <div className="flex-1 min-w-0">

            <div className="flex items-center gap-3">
              <Globe className="h-7 w-7 text-blue-400 shrink-0" />

              <h1 className="text-4xl font-bold break-words">
                {repositoryName}
              </h1>
            </div>

            <p className="mt-3 text-muted-foreground/70 break-words">
              by {owner}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <span className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium">
                {visibility === "Public" ? (
                  <>
                    <Globe className="mr-2 h-4 w-4 text-blue-400" />
                    Public
                  </>
                ) : (
                  <>
                    <Lock className="mr-2 h-4 w-4 text-muted-foreground" />
                    Private
                  </>
                )}
              </span>

              <span className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium">
                <span className="mr-2">🟨</span>
                {language}
              </span>

              <span className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm font-medium">
                <span className="mr-2">⚡</span>
                {framework}
              </span>

            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 text-sm">

              <div className="rounded-2xl border border-border/60 bg-background/40 p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                  <Star size={14} className="text-yellow-400" />
                  Stars
                </div>
                <div className="mt-1 font-semibold">
                  {stars.toLocaleString()}
                </div>
              </div>

              <div className="rounded-2xl border border-border/60 bg-background/40 p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                  <GitBranch size={14} className="text-blue-400" />
                  Branch
                </div>
                <div className="mt-1 font-semibold">
                  {branch}
                </div>
              </div>

              <div className="rounded-2xl border border-border/60 bg-background/40 p-4 text-center">
                <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                  <Activity size={14} className="text-emerald-400" />
                  Status
                </div>
                <div className="mt-1 font-semibold">
                  {analysisStatus}
                </div>
              </div>

            </div>

          </div>

          <div className="flex w-full flex-col items-center justify-center rounded-3xl border border-border bg-background/40 p-8 lg:w-80 shrink-0">

            <div className="flex items-end gap-2">
              <div
                className={`text-7xl font-black ${scoreColor(
                  overallScore
                )}`}
              >
                {overallScore}
              </div>
              <span className="pb-2 text-lg font-medium text-muted-foreground">
                /100
              </span>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">
              Overall Engineering Score
            </p>

            <span
              className={`mt-5 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium ${healthStyle(
                repositoryHealth
              )}`}
            >
              <span
                className={`h-2 w-2 rounded-full ${healthDotColor(
                  repositoryHealth
                )}`}
              />
              {repositoryHealth}
            </span>

            <div className="mt-6 w-full border-t border-border/60 pt-5">
              <div className="grid grid-cols-2 gap-4 text-center text-sm">
                <div>
                  <p className="text-muted-foreground">Framework</p>
                  <p className="mt-1 font-medium break-words">{framework}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Language</p>
                  <p className="mt-1 font-medium break-words">{language}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <CheckCircle2 size={12} className="text-emerald-400" />
                Last analyzed{" "}
                {validAnalyzedDate
                  ? timeAgo(validAnalyzedDate)
                  : "Unknown"}
              </div>
            </div>

          </div>

        </div>

        <div className="my-8 border-t border-border/60" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <p className="text-sm text-muted-foreground">
            Last analyzed •{" "}
            {validAnalyzedDate
              ? validAnalyzedDate.toLocaleString()
              : "Unknown"}
          </p>

          <div className="flex flex-wrap justify-center gap-3 sm:justify-start">

            <button
              onClick={onAnalyzeAgain}
              disabled={isAnalyzing}
              className="h-11 rounded-xl bg-blue-600 px-5 text-white transition-all duration-200 hover:bg-blue-700 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <RefreshCw
                className={`mr-2 inline h-4 w-4 ${
                  isAnalyzing ? "animate-spin" : ""
                }`}
              />

              {isAnalyzing
                ? "Analyzing..."
                : "Analyze Again"}
            </button>

            <div className="h-11 [&>*]:h-11">
              <ExportMenu
                onJson={onExportJson}
                onMarkdown={onExportMarkdown}
                onPdf={onExportPdf}
              />
            </div>

           <button
  onClick={onShare}
  className="h-11 rounded-xl border border-border bg-muted/40 px-5 transition-all duration-200 hover:bg-muted hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <Share2 className="mr-2 inline h-4 w-4" />
  Share
</button>

<a
  href={repositoryUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-medium transition-all duration-200 hover:scale-[1.02] hover:border-blue-500/40 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <Globe className="h-4 w-4" />
  <span>View GitHub</span>
</a>

          </div>

        </div>

      </div>
    </motion.section>
  );
}