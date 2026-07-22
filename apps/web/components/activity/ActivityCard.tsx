"use client";

import {
  CheckCircle2,
  Clock3,
  BrainCircuit,
} from "lucide-react";

interface Props {
  title: string;
  description: string;
  time: string;
}

export default function ActivityCard({
  title,
  description,
  time,
}: Props) {
  return (
    <div className="rounded-3xl border bg-card p-6 transition hover:border-cyan-500/40">

      <div className="flex items-start justify-between">

        <div className="flex gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600">
            <BrainCircuit className="h-6 w-6" />
          </div>

          <div>

            <h3 className="font-semibold">
              {title}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              {description}
            </p>

          </div>

        </div>

        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600">
          Completed
        </span>

      </div>

      <div className="mt-5 flex items-center justify-between border-t pt-4">

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock3 className="h-4 w-4" />
          {time}
        </div>

        <CheckCircle2 className="h-5 w-5 text-emerald-500" />

      </div>

    </div>
  );
}