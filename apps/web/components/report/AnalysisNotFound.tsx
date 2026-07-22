"use client";

import Link from "next/link";
import { SearchX, ArrowLeft } from "lucide-react";

export default function AnalysisNotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-10 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-muted">
          <SearchX className="h-10 w-10 text-muted-foreground" />
        </div>

        <h2 className="mt-6 text-2xl font-bold">
          Analysis Not Available
        </h2>

        <p className="mt-3 text-muted-foreground leading-7">
          This repository hasn't been analyzed yet, or the report
          could not be generated. Run an analysis to generate the
          engineering report.
        </p>

        <div className="mt-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}