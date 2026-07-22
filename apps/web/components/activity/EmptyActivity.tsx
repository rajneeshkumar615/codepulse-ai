"use client";

import { Activity } from "lucide-react";

export default function EmptyActivity() {
  return (
    <div className="flex h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed">

      <Activity className="h-14 w-14 text-cyan-600" />

      <h2 className="mt-5 text-2xl font-bold">
        No Activity Yet
      </h2>

      <p className="mt-2 text-center text-muted-foreground">
        Import a repository and start analyzing it to build your engineering activity timeline.
      </p>

    </div>
  );
}