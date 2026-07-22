"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Circle } from "lucide-react";
import { PipelineNodeData } from "./PipelineData";

interface Props {
  node: PipelineNodeData;
  compact?: boolean;
}

export default function PipelineNode({
  node,
  compact = false,
}: Props) {
  const Icon = node.icon;

  const statusIcon = () => {
    switch (node.status) {
      case "completed":
        return (
          <CheckCircle2
            size={15}
            className="text-emerald-400"
          />
        );

      case "running":
        return (
          <Loader2
            size={15}
            className="animate-spin text-blue-400"
          />
        );

      default:
        return (
          <Circle
            size={15}
            className="text-foreground/30"
          />
        );
    }
  };

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: .25,
      }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-white/20 hover:shadow-xl ${
        compact ? "p-4" : "p-5"
      }`}
    >
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at top right, ${node.color}22, transparent 60%)`,
        }}
      />

      <div className="relative z-10">

        <div className="flex items-start justify-between">

          <motion.div
            whileHover={{
              rotate: 8,
              scale: 1.08,
            }}
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{
              background: `${node.color}20`,
            }}
          >
            <Icon
              size={22}
              style={{
                color: node.color,
              }}
            />
          </motion.div>

          {statusIcon()}
        </div>

        <h3 className="mt-5 font-semibold text-base">
          {node.title}
        </h3>

        <p className="mt-2 text-sm text-foreground/55 leading-6">
          {node.subtitle}
        </p>

      </div>
    </motion.div>
  );
}