"use client";

import Link from "next/link";
import {
  FolderGit2,
  Globe,
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Rocket,
} from "lucide-react";

export default function RepositoryEmpty() {
  return (
    <div className="relative overflow-hidden rounded-3xl border bg-card">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5" />

      <div className="relative flex min-h-[560px] flex-col items-center justify-center px-8 py-16 text-center">

        {/* Icon */}

        <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-2xl shadow-cyan-500/20">

          <FolderGit2 className="h-12 w-12" />

        </div>

        {/* Badge */}

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-600">

          <Sparkles className="h-4 w-4" />

          AI Developer Intelligence

        </div>

        {/* Heading */}

        <h1 className="max-w-2xl text-4xl font-bold tracking-tight">

          No Repositories Yet

        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">

          Connect your GitHub account and import repositories to unlock
          engineering intelligence, architecture visualization, AI code
          insights, security analysis, repository health monitoring and
          professional PDF reports.

        </p>

        {/* CTA */}

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            href="/dashboard/new"
            className="inline-flex items-center gap-2 rounded-2xl bg-cyan-600 px-6 py-3 font-medium text-white shadow-lg shadow-cyan-600/20 transition hover:scale-[1.03] hover:bg-cyan-700"
          >
            <Globe className="h-5 w-5" />

            Import First Repository

            <ArrowRight className="h-4 w-4" />
          </Link>

          <button className="rounded-2xl border px-6 py-3 font-medium transition hover:border-cyan-500 hover:bg-muted">

            Learn More

          </button>

        </div>

        {/* Feature Cards */}

        <div className="mt-16 grid w-full max-w-5xl gap-6 md:grid-cols-3">

          <div className="rounded-2xl border bg-background/70 p-6 text-left">

            <BrainCircuit className="mb-4 h-10 w-10 text-cyan-500" />

            <h3 className="mb-2 font-semibold">
              AI Code Intelligence
            </h3>

            <p className="text-sm text-muted-foreground">
              Analyze architecture, dependencies, complexity,
              engineering score and AI recommendations.
            </p>

          </div>

          <div className="rounded-2xl border bg-background/70 p-6 text-left">

            <FolderGit2 className="mb-4 h-10 w-10 text-emerald-500" />

            <h3 className="mb-2 font-semibold">
              Repository Insights
            </h3>

            <p className="text-sm text-muted-foreground">
              Explore repository structure, metrics, technology stack,
              documentation quality and project health.
            </p>

          </div>

          <div className="rounded-2xl border bg-background/70 p-6 text-left">

            <Rocket className="mb-4 h-10 w-10 text-purple-500" />

            <h3 className="mb-2 font-semibold">
              Production Reports
            </h3>

            <p className="text-sm text-muted-foreground">
              Generate executive reports, engineering dashboards,
              roadmap planning and downloadable PDF exports.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}