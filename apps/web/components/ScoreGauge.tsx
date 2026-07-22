"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { Info } from "lucide-react";

interface ScoreGaugeProps {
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

function getScoreColor(score: number) {
  if (score >= 90)
    return { color: "#10b981", label: "Excellent" };
  if (score >= 75)
    return { color: "#3b82f6", label: "Good" };
  if (score >= 60)
    return { color: "#f59e0b", label: "Needs Attention" };
  return { color: "#ef4444", label: "Critical" };
}

function metricDescription(metric: string) {
  switch (metric) {
    case "Maintainability":
      return "How easily the repository can be modified.";
    case "Security":
      return "Potential security risks detected.";
    case "Performance":
      return "Runtime efficiency and optimization.";
    case "Architecture":
      return "Project structure and engineering quality.";
    case "Documentation":
      return "Quality of repository documentation.";
    case "Testing":
      return "Automated testing coverage.";
    default:
      return "";
  }
}

const RADIUS = 90;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScoreGauge({ score, metrics }: ScoreGaugeProps) {
  const scoreColor = getScoreColor(score);
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);
  const progressValue = useMotionValue(0);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const controls = animate(progressValue, score, {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setDisplay(Math.round(value)),
    });

    return () => controls.stop();
  }, [progressValue, score]);

  const dashOffset = CIRCUMFERENCE - (display / 100) * CIRCUMFERENCE;

  const metricEntries: { label: string; value: number }[] = [
    { label: "Maintainability", value: metrics.maintainability },
    { label: "Security", value: metrics.security },
    { label: "Performance", value: metrics.performance },
    { label: "Architecture", value: metrics.architecture },
    { label: "Documentation", value: metrics.documentation },
    { label: "Testing", value: metrics.testing },
  ];

  const strongest = [...metricEntries].sort((a, b) => b.value - a.value)[0];
  const weakest = [...metricEntries].sort((a, b) => a.value - b.value)[0];

  return (
    <div
      className="group relative h-fit self-start overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
      style={{
        boxShadow: `0 0 0 rgba(0,0,0,0), 0 0 40px ${scoreColor.color}15`,
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `
            radial-gradient(circle at top right, ${scoreColor.color}22, transparent 35%),
            radial-gradient(circle at bottom left, ${scoreColor.color}10, transparent 45%)
          `,
        }}
      />

      <div className="relative z-10">
        <div className="text-center">
          <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-foreground/40">
            Engineering Intelligence
          </h3>
          <p className="mt-1.5 text-xs text-foreground/30">
            AI generated software quality assessment
          </p>

          <p className="mt-5 rounded-xl border border-border bg-background/50 p-4 text-sm leading-7 text-foreground/60">
            This engineering score combines maintainability, architecture,
            security, performance, documentation and testing into a single
            repository health indicator.
          </p>
        </div>

        <div className="relative mt-7 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            className="absolute h-56 w-56 rounded-full blur-3xl"
            style={{
              background: `${scoreColor.color}22`,
            }}
          />

          <svg width={240} height={240} className="-rotate-90">
            <circle
              cx="120" cy="120" r={RADIUS}
              stroke="rgba(255,255,255,.08)" strokeWidth="15" fill="none"
            />
            <motion.circle
              cx="120" cy="120" r={RADIUS}
              fill="none" stroke={scoreColor.color} strokeWidth="15"
              strokeLinecap="round" strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: CIRCUMFERENCE }}
              animate={{ strokeDashoffset: dashOffset }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ filter: `drop-shadow(0 0 8px ${scoreColor.color}66)` }}
            />
          </svg>

          <div className="absolute flex flex-col items-center">
            <div className="flex items-end font-mono">
              <span className="text-6xl font-bold tabular-nums text-foreground">
                {display}
              </span>
              <span className="mb-1.5 ml-1 text-xl text-foreground/40">/100</span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="mt-2.5"
            >
              <span
                className="rounded-full px-3.5 py-1.5 text-sm font-semibold"
                style={{ background: `${scoreColor.color}20`, color: scoreColor.color }}
              >
                {scoreColor.label}
              </span>
            </motion.div>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-background/50 p-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/40">Best Area</p>
            <p className="mt-1.5 text-base font-medium text-foreground">
              {strongest.label} <span className="text-foreground/40">•</span>{" "}
              <span style={{ color: getScoreColor(strongest.value).color }}>{strongest.value}</span>
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background/50 p-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/40">Weakest Area</p>
            <p className="mt-1.5 text-base font-medium text-foreground">
              {weakest.label} <span className="text-foreground/40">•</span>{" "}
              <span style={{ color: getScoreColor(weakest.value).color }}>{weakest.value}</span>
            </p>
          </div>
        </div>

        {/* AI Highlights */}
        <div className="mt-6 rounded-2xl border border-border bg-background/50 p-5">
          <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/40">
            AI Highlights
          </p>

          <ul className="mt-4 space-y-4 text-base">
            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="text-foreground/70">
                Strongest engineering area is{" "}
                <span className="font-semibold text-foreground">
                  {strongest.label}
                </span>
                .
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="text-foreground/70">
                Primary improvement opportunity is{" "}
                <span className="font-semibold text-foreground">
                  {weakest.label}
                </span>
                .
              </span>
            </li>

            <li className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-blue-400" />
              <span className="text-foreground/70">
                Repository health classified as{" "}
                <span
                  style={{
                    color: scoreColor.color,
                  }}
                  className="font-semibold"
                >
                  {scoreColor.label}
                </span>
                .
              </span>
            </li>
          </ul>
        </div>

        {/* Repository Grade */}
        <div className="mt-6 rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/40">
                Repository Grade
              </p>

              <h3 className="mt-2.5 text-xl font-semibold">
                {score >= 90
                  ? "A+"
                  : score >= 80
                  ? "A"
                  : score >= 70
                  ? "B"
                  : score >= 60
                  ? "C"
                  : "D"}
              </h3>
            </div>

            <div
              className="rounded-full px-5 py-2.5 text-sm font-semibold"
              style={{
                background: `${scoreColor.color}15`,
                color: scoreColor.color,
              }}
            >
              {scoreColor.label}
            </div>
          </div>
        </div>

        <div className="mt-7 space-y-4 border-t border-border pt-6">
          {metricEntries.map((metric, index) => {
            const metricColor = getScoreColor(metric.value);
            return (
              <motion.div
                key={metric.label}
                whileHover={{ y: -4, scale: 1.02 }}
                className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-white/20 hover:shadow-xl"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{
                        background: metricColor.color,
                        boxShadow: `0 0 10px ${metricColor.color}`,
                      }}
                    />

                    <span className="text-sm text-foreground/60">
                      {metric.label}
                    </span>

                    <div
                      title={metricDescription(metric.label)}
                      className="cursor-help"
                    >
                      <Info
                        size={16}
                        className="opacity-40 transition-opacity hover:opacity-100"
                      />
                    </div>
                  </div>

                  <div
                    className="rounded-lg px-2.5 py-1.5 text-sm font-bold"
                    style={{
                      background: `${metricColor.color}15`,
                      color: metricColor.color,
                    }}
                  >
                    {metric.value}
                  </div>
                </div>

                <div className="relative mt-5 h-2.5 w-full overflow-hidden rounded-full bg-foreground/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${metric.value}%`,
                    }}
                    transition={{
                      delay: index * 0.1,
                      duration: 0.8,
                    }}
                    className="relative h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg,
                        ${metricColor.color} 0%,
                        ${metricColor.color}AA 70%,
                        ${metricColor.color}55 100%)`,
                      boxShadow: `0 0 14px ${metricColor.color}55`,
                    }}
                  >
                    <motion.div
                      animate={{
                        x: [0, 18, 0],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 2.5,
                      }}
                      className="absolute right-2 top-1/2 h-1.5 w-6 -translate-y-1/2 rounded-full bg-white/50 blur-[1px]"
                    />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}