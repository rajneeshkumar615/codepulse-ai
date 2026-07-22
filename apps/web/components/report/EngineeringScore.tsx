"use client";

import { motion, animate } from "framer-motion";
import { useEffect, useState } from "react";

interface EngineeringScoreProps {
  score: number;
  metrics: {
    maintainability: number;
    security: number;
    performance: number;
    architecture: number;
    documentation: number;
    testing: number;
  };
}

export default function EngineeringScore({
  score,
  metrics,
}: EngineeringScoreProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.5,
      onUpdate(v) {
        setValue(Math.round(v));
      },
    });

    return () => controls.stop();
  }, [score]);

  const radius = 92;
  const stroke = 12;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (score / 100) * circumference;

  const color =
    score >= 90
      ? "#10b981"
      : score >= 75
      ? "#3b82f6"
      : score >= 60
      ? "#f59e0b"
      : "#ef4444";

  const quality =
    score >= 90
      ? "Excellent"
      : score >= 75
      ? "Good"
      : score >= 60
      ? "Needs Attention"
      : "Critical";

  const metricList = [
    ["Maintainability", metrics.maintainability],
    ["Security", metrics.security],
    ["Performance", metrics.performance],
    ["Architecture", metrics.architecture],
    ["Documentation", metrics.documentation],
    ["Testing", metrics.testing],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-3xl border border-border bg-gradient-to-br from-card to-muted/20 p-8"
    >
      <h2 className="text-center text-xl font-semibold tracking-tight">
        Overall Engineering Score
      </h2>

      <div className="mt-10 flex justify-center">
        <div className="relative h-56 w-56">
          <svg
            className="absolute inset-0 -rotate-90"
            width="224"
            height="224"
          >
            <circle
              cx="112"
              cy="112"
              r={radius}
              fill="none"
              stroke="#262626"
              strokeWidth={stroke}
            />

            <motion.circle
              cx="112"
              cy="112"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={stroke}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{
                strokeDashoffset: circumference,
              }}
              animate={{
                strokeDashoffset: offset,
              }}
              transition={{
                duration: 1.5,
              }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div
              className="text-6xl font-black"
              style={{ color }}
            >
              {value}
            </div>

            <div className="mt-2 text-sm text-muted-foreground">
              /100
            </div>

            <div
              className="mt-3 rounded-full px-4 py-1 text-sm font-medium"
              style={{
                color,
                border: `1px solid ${color}`,
              }}
            >
              {quality}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-5">
        {metricList.map(([name, value]) => (
          <div
            key={name}
            className="flex min-h-[110px] flex-col justify-between rounded-2xl border border-border bg-background/40 p-5 transition hover:border-blue-500/30 hover:bg-muted/40"
          >
            <div className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {name}
            </div>

            <div className="mt-3 text-center text-3xl font-bold">
              {value}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}