"use client";

import {
  GitBranch,
  Globe,
  Brain,
  Download,
  Share2,
  RefreshCw,
} from "lucide-react";
import { motion } from "framer-motion";

interface Activity {
  icon: React.ElementType;
  title: string;
  time: string;
  status?: string;
}

interface Props {
  activities: Activity[];
}

export default function RepositoryActivityFeed({
  activities,
}: Props) {
  if (!activities.length) {
    return (
      <section className="rounded-3xl border border-border bg-card p-10 text-center">
        <GitBranch className="mx-auto h-12 w-12 text-muted-foreground" />

        <h2 className="mt-5 text-xl font-bold">
          Repository Activity
        </h2>

        <p className="mt-3 text-muted-foreground">
          No repository events have been recorded yet.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            Repository Activity
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Recent engineering events and repository lifecycle.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background/40 px-4 py-2">
          <p className="text-xs text-muted-foreground">Events</p>
          <p className="text-2xl font-bold">{activities.length}</p>
        </div>
      </div>

      <div className="relative mt-8">
        <div className="absolute left-5 top-2 bottom-2 w-px bg-border" />

        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="relative flex gap-5 pb-8 last:pb-0"
            >
              <div className="relative z-10 rounded-full border border-blue-500/20 bg-blue-500/10 p-3">
                <Icon className="h-5 w-5 text-blue-500" />
              </div>

              <div className="flex-1 rounded-2xl border border-border bg-background/40 p-5">
                <p className="font-semibold">{activity.title}</p>

                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{activity.time}</span>
                </div>

                <span
                  className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-semibold
                  ${
                    activity.status === "Completed"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : activity.status === "Warning"
                      ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
                      : activity.status === "Failed"
                      ? "bg-red-500/10 text-red-400 border border-red-500/20"
                      : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                  }`}
                >
                  {activity.status ?? "Completed"}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}