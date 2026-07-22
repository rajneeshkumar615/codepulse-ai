"use client";

import { motion } from "framer-motion";
import GraphNode from "./GraphNode";
import GraphEdge from "./GraphEdge";
import AnimatedParticles from "./AnimatedParticles";

interface Props {
  score: number;
  metrics?: {
    maintainability?: number;
    security?: number;
    performance?: number;
    architecture?: number;
    documentation?: number;
    testing?: number;
  };
}

export default function EngineeringGraph({
  score,
  metrics,
}: Props) {
  if (!metrics) {
    return (
      <div className="rounded-3xl border border-border bg-card p-8">
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          Engineering metrics unavailable.
        </div>
      </div>
    );
  }

  const nodes = [
    {
      title: "Maintainability",
      value: metrics.maintainability ?? 0,
      color: "#3B82F6",
      x: 140,
      y: 80,
    },
    {
      title: "Security",
      value: metrics.security ?? 0,
      color: "#EF4444",
      x: 420,
      y: 80,
    },
    {
      title: "Architecture",
      value: metrics.architecture ?? score,
      color: "#8B5CF6",
      x: 280,
      y: 220,
    },
    {
      title: "Testing",
      value: metrics.testing ?? 0,
      color: "#F59E0B",
      x: 140,
      y: 360,
    },
    {
      title: "Documentation",
      value: metrics.documentation ?? 0,
      color: "#06B6D4",
      x: 420,
      y: 360,
    },
    {
      title: "Performance",
      value: metrics.performance ?? 0,
      color: "#22C55E",
      x: 280,
      y: 500,
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,.06),transparent_70%)]" />

      <div className="relative flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">
            Engineering Intelligence Graph
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Relationship between engineering quality dimensions.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-background/60 px-5 py-3 text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            Overall Score
          </p>

          <p className="font-mono text-4xl font-black">
            {score}
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45 }}
        className="relative mt-8 overflow-x-auto"
      >
        <svg
          viewBox="0 0 560 540"
          className="mx-auto h-[620px] min-w-[560px] w-full"
        >
          <GraphEdge fromX={140} fromY={80} toX={280} toY={220} />
          <GraphEdge fromX={420} fromY={80} toX={280} toY={220} />
          <GraphEdge fromX={280} fromY={220} toX={140} toY={360} />
          <GraphEdge fromX={280} fromY={220} toX={420} toY={360} />
          <GraphEdge fromX={140} fromY={360} toX={280} toY={500} />
          <GraphEdge fromX={420} fromY={360} toX={280} toY={500} />

          <AnimatedParticles
            fromX={140}
            fromY={80}
            toX={280}
            toY={220}
          />

          <AnimatedParticles
            fromX={420}
            fromY={80}
            toX={280}
            toY={220}
          />

          <AnimatedParticles
            fromX={280}
            fromY={220}
            toX={280}
            toY={500}
          />

          {nodes.map((node) => (
            <GraphNode
              key={node.title}
              {...node}
            />
          ))}
        </svg>
      </motion.div>
    </section>
  );
}