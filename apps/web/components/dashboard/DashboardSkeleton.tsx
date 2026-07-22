"use client";

import { motion } from "framer-motion";

export default function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Hero */}
      <div className="rounded-3xl border border-border bg-card p-8">
        <div className="h-8 w-72 rounded-lg bg-muted" />
        <div className="mt-4 h-4 w-96 rounded bg-muted" />

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-background/40 p-5"
            >
              <div className="h-3 w-20 rounded bg-muted" />
              <div className="mt-4 h-8 w-16 rounded bg-muted" />
            </div>
          ))}
        </div>
      </div>

      {/* KPI */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="h-3 w-24 rounded bg-muted" />
            <div className="mt-4 h-8 w-20 rounded bg-muted" />
            <div className="mt-3 h-2 w-full rounded bg-muted" />
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-card p-6"
          >
            <div className="h-10 w-10 rounded-xl bg-muted" />
            <div className="mt-4 h-4 w-32 rounded bg-muted" />
            <div className="mt-2 h-3 w-full rounded bg-muted" />
            <div className="mt-1 h-3 w-2/3 rounded bg-muted" />
          </div>
        ))}
      </div>

      {/* Repository Cards */}
      <div className="space-y-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl border border-border bg-card p-7"
          >
            <div className="flex justify-between">
              <div className="space-y-3">
                <div className="h-6 w-56 rounded bg-muted" />
                <div className="h-4 w-96 rounded bg-muted" />
              </div>

              <div className="h-20 w-20 rounded-2xl bg-muted" />
            </div>

            <div className="mt-8 flex gap-3">
              {Array.from({ length: 4 }).map((_, j) => (
                <div
                  key={j}
                  className="h-10 w-28 rounded-xl bg-muted"
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}