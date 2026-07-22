"use client";

import {
  Shield,
  Gauge,
  BrainCircuit,
  TrendingUp,
} from "lucide-react";

interface ExecutiveSummaryProps {
  score: number;
  health: string;
  maturity: string;
  risk: string;
}

const cards = [
  {
    title: "Engineering Score",
    icon: Gauge,
    key: "score",
  },
  {
    title: "Repository Health",
    icon: TrendingUp,
    key: "health",
  },
  {
    title: "Risk Level",
    icon: Shield,
    key: "risk",
  },
  {
    title: "AI Maturity",
    icon: BrainCircuit,
    key: "maturity",
  },
];

export default function ExecutiveSummary({
  score,
  health,
  maturity,
  risk,
}: ExecutiveSummaryProps) {
  const values = {
    score: `${score}/100`,
    health,
    maturity,
    risk,
  };

  return (
    <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="group flex min-h-[180px] flex-col justify-between rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <Icon className="h-7 w-7 text-blue-400" />
              </div>
            </div>

            <p className="mt-7 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {card.title}
            </p>

            <h3
              className={`mt-3 break-words text-3xl font-bold leading-tight ${
                card.key === "score" ? "text-blue-400" : ""
              }`}
            >
              {values[card.key as keyof typeof values]}
            </h3>

            <div className="mt-6 h-1 w-12 rounded-full bg-blue-500/40 transition-all duration-300 group-hover:w-20" />
          </div>
        );
      })}
    </section>
  );
}