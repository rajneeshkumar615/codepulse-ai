"use client";

import { motion } from "framer-motion";
import { Boxes, Zap, ShieldCheck, GitBranch } from "lucide-react";
import { staggerContainer, fadeInUp } from "@/lib/animation";
import { getScoreColor, getScoreLabel } from "@/lib/score-color";

interface Props {
  report: any;
}

export default function RepositoryHealth({ report }: Props) {
  const metrics = report.metrics ?? {};

  const items = [
    {
      title: "Architecture",
      icon: Boxes,
      score: metrics.architecture ?? 0,
    },
    {
      title: "Performance",
      icon: Zap,
      score: metrics.performance ?? 0,
    },
    {
      title: "Security",
      icon: ShieldCheck,
      score: metrics.security ?? 0,
    },
    {
      title: "Complexity",
      icon: GitBranch,
      score: metrics.complexity ?? 0,
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-4.5 shadow-sm">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.06),transparent_45%)]" />
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-[22px] font-black tracking-tight">
              Repository Health
            </h2>

            <p className="mt-1 text-[15px] text-foreground/50">
              AI-generated engineering quality overview
            </p>
          </div>

          <div className="min-w-[104px] shrink-0 rounded-xl border-2 border-border bg-background/60 px-4 py-3 text-center shadow-sm">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-foreground/40">
              Overall
            </p>

            <p className="font-mono text-[34px] font-black text-success leading-tight">
              {report.ai?.score ?? report.score}
            </p>

            <p className="text-[9px] font-semibold uppercase tracking-wider text-foreground/40">
              Engineering
            </p>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-4 grid grid-cols-1 gap-2.5"
        >
          {items.map((item) => (
            <HealthMetricCard key={item.title} {...item} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

const HOVER_BORDER_CLASS: Record<string, string> = {
  "text-success": "hover:border-success/40",
  "text-info": "hover:border-info/40",
  "text-warning": "hover:border-warning/40",
  "text-danger": "hover:border-danger/40",
};

function HealthMetricCard({
  title,
  icon: Icon,
  score,
}: {
  title: string;
  icon: React.ElementType;
  score: number;
}) {
  const color = getScoreColor(score);
  const label = getScoreLabel(score);
  const hoverBorderClass =
    HOVER_BORDER_CLASS[color.text] ?? "hover:border-foreground/20";

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{
        y: -1,
        scale: 1.01,
      }}
      transition={{
        duration: 0.25,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group rounded-xl border-2 border-border bg-background/40 p-4.5 transition-all duration-300 ${hoverBorderClass}`}
    >
      <div className="flex items-center gap-4">
        <div
          className="flex shrink-0 items-center justify-center rounded-xl p-4"
          style={{
            backgroundColor: `${color.hex}18`,
            border: `2px solid ${color.hex}40`,
            color: color.hex,
          }}
        >
          <Icon size={23} strokeWidth={2.5} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="min-w-0 flex-1 truncate text-[17px] font-black text-foreground leading-tight">
              {title}
            </h3>

            <span
              className="shrink-0 whitespace-nowrap font-mono text-[22px] font-black leading-tight"
              style={{ color: color.hex }}
            >
              {score}
              <span className="text-xs font-semibold text-muted-foreground">
                /100
              </span>
            </span>
          </div>

          <p className={`mt-0.5 text-[13px] font-extrabold leading-tight ${color.text}`}>
            {label}
          </p>

          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border">
            <motion.div
              className="h-1.5 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${color.hex}, ${color.hex}99)`,
                boxShadow: `0 0 6px ${color.hex}55`,
              }}
              initial={{ width: 0 }}
              whileInView={{ width: `${score}%` }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.1,
              }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
} 