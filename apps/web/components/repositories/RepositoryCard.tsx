"use client";

import Link from "next/link";
import {
  Star,
  GitFork,
  ArrowUpRight,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";

interface RepositoryCardProps {
  project: {
    id: string;
    name: string;
    description?: string | null;
    language?: string | null;
    stars?: number | null;
    forks?: number | null;
    updatedAt?: string | Date;
    githubUrl?: string | null;
  };
}

export default function RepositoryCard({
  project,
}: RepositoryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:border-cyan-500/40 hover:shadow-2xl">

      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="space-y-6 p-7">

        <div className="flex items-start justify-between">

          <div>

            <h3 className="text-xl font-semibold">
              {project.name}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
              {project.description || "AI repository ready for analysis"}
            </p>

          </div>

          <BrainCircuit className="h-6 w-6 text-cyan-500" />

        </div>

        <div className="flex flex-wrap gap-2">

          {project.language && (
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600">
              {project.language}
            </span>
          )}

          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
            AI Ready
          </span>

        </div>

        <div className="grid grid-cols-2 gap-3">

          <div className="rounded-xl bg-muted/40 p-3">

            <div className="text-xs text-muted-foreground">
              Stars
            </div>

            <div className="mt-1 flex items-center gap-2 font-semibold">
              <Star size={16}/>
              {project.stars ?? 0}
            </div>

          </div>

          <div className="rounded-xl bg-muted/40 p-3">

            <div className="text-xs text-muted-foreground">
              Forks
            </div>

            <div className="mt-1 flex items-center gap-2 font-semibold">
              <GitFork size={16}/>
              {project.forks ?? 0}
            </div>

          </div>

        </div>

        <div className="flex items-center justify-between border-t pt-5">

          <div className="flex items-center gap-2 text-xs text-emerald-600">

            <ShieldCheck size={16}/>

            Repository Synced

          </div>

          <Link
            href={`/dashboard/projects/${project.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700"
          >
            Analyze

            <ArrowUpRight size={16}/>
          </Link>

        </div>

      </div>

    </div>
  );
}