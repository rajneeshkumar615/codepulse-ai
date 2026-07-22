"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animation";

interface Props {
  report: any;
}

export default function ScoreRadarChart({ report }: Props) {
  const metrics = report.metrics ?? {};

  const data = [
    {
      metric: "Architecture",
      value: metrics.architecture ?? report.score ?? 0,
    },
    {
      metric: "Performance",
      value: metrics.performance ?? 0,
    },
    {
      metric: "Security",
      value: metrics.security ?? 0,
    },
    {
      metric: "Documentation",
      value: metrics.documentation ?? 0,
    },
    {
      metric: "Testing",
      value: metrics.testing ?? 0,
    },
    {
      metric: "Maintainability",
      value: metrics.maintainability ?? report.score ?? 0,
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
      className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-info/40"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">
            Engineering Profile
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Multi-dimensional engineering quality analysis
          </p>
        </div>

        <div className="rounded-lg border border-info/30 bg-info/10 px-3 py-1">
          <span className="font-mono text-xs font-semibold text-info">
            Radar
          </span>
        </div>
      </div>

      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart
            data={data}
            outerRadius="78%"
          >
            <PolarGrid
              stroke="#27272A"
              strokeDasharray="3 3"
            />

            <PolarAngleAxis
              dataKey="metric"
              tick={{
                fill: "#FAFAFA",
                fontSize: 12,
                opacity: 0.8,
              }}
            />

            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              axisLine={false}
              tick={{
                fill: "#FAFAFA",
                fontSize: 10,
                opacity: 0.35,
              }}
            />

            <Radar
              dataKey="value"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.22}
              strokeWidth={3}
              animationDuration={1200}
              dot={{
                r: 4,
                fill: "#3B82F6",
                stroke: "#09090B",
                strokeWidth: 2,
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}