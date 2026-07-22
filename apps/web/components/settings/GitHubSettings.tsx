"use client";

import { Globe } from "lucide-react";

interface GitHubSettingsProps {
  user?: any;
}

export default function GitHubSettings({
  user,
}: GitHubSettingsProps) {
  return (
    <div className="rounded-2xl border bg-card p-6">

      <div className="flex items-center gap-3">
        <Globe className="h-6 w-6" />
        <h2 className="text-xl font-semibold">
          GitHub Integration
        </h2>
      </div>

      <p className="mt-3 text-muted-foreground">
        Manage connected GitHub account.
      </p>

      <button className="mt-6 rounded-xl bg-cyan-600 px-5 py-3 text-white">
        Reconnect GitHub
      </button>

    </div>
  );
}