"use client";

import {
  FolderGit2,
  BrainCircuit,
  Trophy,
  TrendingUp,
} from "lucide-react";

interface Props {
  repositories: number;
  averageScore: number;
  reports: number;
}

const cards = (
  repositories: number,
  averageScore: number,
  reports: number
) => [
  {
    title: "Repositories",
    value: repositories,
    subtitle: "Imported repositories",
    icon: FolderGit2,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    title: "Engineering Score",
    value: `${averageScore}/100`,
    subtitle:
      averageScore >= 90
        ? "Excellent"
        : averageScore >= 75
        ? "Good"
        : averageScore >= 50
        ? "Average"
        : "Needs Attention",
    icon: Trophy,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    title: "AI Reports",
    value: reports,
    subtitle: "Completed analyses",
    icon: BrainCircuit,
    color: "text-violet-500",
    bg: "bg-violet-500/10",
  },
  {
    title: "Repository Health",
    value: `${Math.round(
      repositories
        ? (reports / repositories) * 100
        : 0
    )}%`,
    subtitle: "Repositories analysed",
    icon: TrendingUp,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
];

export default function KpiGrid({
  repositories,
  averageScore,
  reports,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards(
        repositories,
        averageScore,
        reports
      ).map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="group rounded-3xl border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {card.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {card.value}
                </h2>

                <p className="mt-3 text-sm text-muted-foreground">
                  {card.subtitle}
                </p>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.bg}`}
              >
                <Icon
                  className={`h-7 w-7 ${card.color}`}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}