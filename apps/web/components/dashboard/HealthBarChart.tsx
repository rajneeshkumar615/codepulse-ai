"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animation";
import { getScoreColor } from "@/lib/score-color";

interface Props {
  report: any;
}

export default function HealthBarChart({ report }: Props) {
  const metrics = report.metrics ?? {};

  const data = [
    {
      name: "Architecture",
      score: metrics.architecture ?? 0,
    },
    {
      name: "Performance",
      score: metrics.performance ?? 0,
    },
    {
      name: "Security",
      score: metrics.security ?? 0,
    },
    {
      name: "Testing",
      score: metrics.testing ?? 0,
    },
    {
      name: "Documentation",
      score: metrics.documentation ?? 0,
    },
    {
      name: "Maintainability",
      score: metrics.maintainability ?? report.score ?? 0,
    },
  ];

  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -2 }}
      transition={{
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-success/30"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            Health Comparison
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Engineering score across repository dimensions
          </p>
        </div>

        <div className="rounded-lg border border-success/30 bg-success/10 px-3 py-1">
          <span className="font-mono text-xs font-semibold text-success">
            Metrics
          </span>
        </div>
      </div>

      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            barSize={40}
            margin={{
              top: 10,
              right: 10,
              left: -15,
              bottom: 5,
            }}
          >
            <CartesianGrid
              stroke="#27272A"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              tick={{
                fill: "#FAFAFA",
                fontSize: 12,
                opacity: 0.8,
              }}
              tickLine={false}
              axisLine={{ stroke: "#27272A" }}
            />

            <YAxis
              domain={[0, 100]}
              tick={{
                fill: "#FAFAFA",
                fontSize: 11,
                opacity: 0.45,
              }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              cursor={{
                fill: "#27272A",
                opacity: 0.35,
              }}
              contentStyle={{
                backgroundColor: "#18181B",
                border: "1px solid #27272A",
                borderRadius: 12,
                color: "#FAFAFA",
              }}
            />

            <Bar
              dataKey="score"
              radius={[10, 10, 0, 0]}
              animationDuration={1000}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={getScoreColor(entry.score).hex}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}