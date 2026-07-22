"use client";

import Link from "next/link";
import { Download, RefreshCw, Plus } from "lucide-react";

interface RepositoryActionsProps {
  onRefresh?: () => void | Promise<void>;
}

export default function RepositoryActions({
  onRefresh,
}: RepositoryActionsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">

      <Link
        href="/dashboard/new"
        className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-white transition hover:bg-cyan-700"
      >
        <Plus className="h-4 w-4" />
        Import Repository
      </Link>

      <button
        onClick={onRefresh}
        className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 hover:bg-muted"
      >
        <RefreshCw className="h-4 w-4" />
        Refresh
      </button>

      <button className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 hover:bg-muted">
        <Download className="h-4 w-4" />
        Export
      </button>

    </div>
  );
}