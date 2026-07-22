"use client";

import {
  LineChart,
  Line,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  TrendingUp,
  Activity,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

interface HistoryItem {
  id: string;
  createdAt: string;
  aiReport: {
    score: number;
  };
}

interface Props {
  history: HistoryItem[];
}

export default function ScoreTrendChart({
  history,
}: Props) {
  if (!history.length) {
    return (
      <section className="rounded-3xl border border-border bg-card p-10">
        <h2 className="text-2xl font-bold">
          Engineering Score Trend
        </h2>

        <div className="flex h-72 items-center justify-center text-muted-foreground">
          No historical analysis available.
        </div>
      </section>
    );
  }

  const data = [...history]
    .reverse()
    .map((item) => ({
      date: new Date(item.createdAt).toLocaleDateString([], {
        month: "short",
        day: "numeric",
      }),
      score: item.aiReport?.score ?? 0,
    }));

  const latest = data[data.length - 1]?.score ?? 0;
  const previous = data[data.length - 2]?.score ?? latest;

  const delta = latest - previous;

  const average =
    Math.round(
      data.reduce((a, b) => a + b.score, 0) /
        data.length
    ) || 0;

  return (
    <section className="rounded-3xl border border-border bg-card p-8">

      <div className="flex flex-wrap items-center justify-between gap-6">

        <div>

          <h2 className="text-2xl font-bold">
            Engineering Trend
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Repository engineering quality over time
          </p>

        </div>

        <div className="flex flex-wrap gap-3">

          <div className="rounded-2xl border border-border bg-background/40 px-5 py-3">
            <p className="text-xs uppercase text-muted-foreground">
              Latest
            </p>

            <p className="mt-1 text-3xl font-black">
              {latest}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background/40 px-5 py-3">
            <p className="text-xs uppercase text-muted-foreground">
              Average
            </p>

            <p className="mt-1 text-3xl font-black">
              {average}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background/40 px-5 py-3">

            <p className="text-xs uppercase text-muted-foreground">
              Trend
            </p>

            <p
              className={`mt-1 flex items-center gap-2 text-2xl font-black ${
                delta >= 0
                  ? "text-emerald-400"
                  : "text-red-400"
              }`}
            >
              <TrendingUp
                className={`h-5 w-5 ${
                  delta < 0 ? "rotate-180" : ""
                }`}
              />

              {delta >= 0 ? "+" : ""}
              {delta}
            </p>

          </div>

        </div>

      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-background/40 p-4">
          <p className="text-xs text-muted-foreground">Current Score</p>
          <p className="mt-2 text-3xl font-bold">{latest}</p>
        </div>

        <div className="rounded-xl border border-border bg-background/40 p-4">
          <p className="text-xs text-muted-foreground">Best Score</p>
          <p className="mt-2 text-3xl font-bold">
            {Math.max(...data.map(d => d.score))}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background/40 p-4">
          <p className="text-xs text-muted-foreground">Average</p>
          <p className="mt-2 text-3xl font-bold">
            {Math.round(
              data.reduce((a, b) => a + b.score, 0) / data.length
            )}
          </p>
        </div>
      </div>

      <div className="mt-10 h-[420px]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="scoreGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#3B82F6"
                  stopOpacity={0.45}
                />

                <stop
                  offset="95%"
                  stopColor="#3B82F6"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#27272A"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tick={{
                fill: "#A1A1AA",
                fontSize: 12,
              }}
              tickLine={false}
            />

            <YAxis
              domain={[0, 100]}
              tick={{
                fill: "#A1A1AA",
                fontSize: 12,
              }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#09090B",
                border: "1px solid #27272A",
                borderRadius: 16,
              }}
            />

            <Area
              dataKey="score"
              fill="url(#scoreGradient)"
              stroke="none"
            />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#3b82f6"
              strokeWidth={4}
              dot={{
                r: 4,
                strokeWidth: 2,
                fill: "#3b82f6",
              }}
              activeDot={{
                r: 8,
                fill: "#fff",
                stroke: "#3b82f6",
                strokeWidth: 3,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <div className="rounded-2xl border border-border bg-background/40 p-5">

          <Activity className="mb-3 h-5 w-5 text-blue-400" />

          <p className="text-xs uppercase text-muted-foreground">
            Total Analyses
          </p>

          <p className="mt-2 text-3xl font-bold">
            {history.length}
          </p>

        </div>

        <div className="rounded-2xl border border-border bg-background/40 p-5">

          <Sparkles className="mb-3 h-5 w-5 text-emerald-400" />

          <p className="text-xs uppercase text-muted-foreground">
            Highest Score
          </p>

          <p className="mt-2 text-3xl font-bold">
            {Math.max(...data.map((x) => x.score))}
          </p>

        </div>

        <div className="rounded-2xl border border-border bg-background/40 p-5">

          <TrendingUp className="mb-3 h-5 w-5 text-yellow-400" />

          <p className="text-xs uppercase text-muted-foreground">
            Lowest Score
          </p>

          <p className="mt-2 text-3xl font-bold">
            {Math.min(...data.map((x) => x.score))}
          </p>

        </div>

      </div>

    </section>
  );
}