"use client";

import { motion } from "framer-motion";
import {
  Activity,
  GitBranch,
  Brain,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "analysis" | "sync" | "repository";
}

interface Props {
  items?: ActivityItem[];
}

const iconMap = {
  analysis: Brain,
  sync: RefreshCw,
  repository: GitBranch,
};

const colorMap = {
  analysis: "text-info bg-info/10 border-info/20",
  sync: "text-success bg-success/10 border-success/20",
  repository: "text-warning bg-warning/10 border-warning/20",
};

export default function RecentActivity({ items = [] }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="rounded-3xl border border-border bg-card p-7"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-semibold">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-foreground/50">
            Latest repository operations
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background/40 p-3">
          <Activity size={18} />
        </div>
      </div>

      <div className="mt-8">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border py-16 text-center">
            <CheckCircle2
              className="mx-auto text-foreground/30"
              size={42}
            />

            <h3 className="mt-5 text-lg font-semibold">
              No Activity Yet
            </h3>

            <p className="mt-2 text-sm text-foreground/50">
              Import or analyze a repository to populate your engineering timeline.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {items.map((item, index) => {
              const Icon = iconMap[item.type];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: index * 0.08,
                    duration: 0.35,
                  }}
                  className="flex gap-5"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${colorMap[item.type]}`}
                  >
                    <Icon size={18} />
                  </div>

                  <div className="flex-1 border-b border-border pb-5 last:border-none">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">
                        {item.title}
                      </h4>

                      <span className="text-xs text-foreground/40">
                        {item.time}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-foreground/60">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}