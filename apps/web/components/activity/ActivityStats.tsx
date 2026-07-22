"use client";

import {
  Activity,
  BrainCircuit,
  FolderGit2,
  BarChart3,
  TrendingUp,
} from "lucide-react";

interface Props {
  repositories: number;
  analyses: number;
  averageScore: number;
}

export default function ActivityStats({
  repositories,
  analyses,
  averageScore,
}: Props) {
  const stats = [
    {
      title: "AI Analyses",
      value: analyses,
      change: `${analyses}`,
      icon: BrainCircuit,
      color: "text-cyan-500",
    },
    {
      title: "Repositories",
      value: repositories,
      change: `${repositories}`,
      icon: FolderGit2,
      color: "text-emerald-500",
    },
    {
      title: "Reports",
      value: analyses,
      change: `${analyses}`,
      icon: BarChart3,
      color: "text-violet-500",
    },
    {
      title: "Health Score",
      value: `${averageScore}%`,
      change: "Live",
      icon: TrendingUp,
      color: "text-orange-500",
    },
  ];

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="group rounded-3xl border bg-card p-6 transition hover:border-cyan-500/40 hover:shadow-xl"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {stat.value}
                </h2>

                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-600">
                  <Activity className="h-3 w-3" />
                  {stat.change}
                </div>
              </div>

              <div className={`rounded-2xl bg-muted p-4 ${stat.color}`}>
                <Icon className="h-7 w-7" />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}