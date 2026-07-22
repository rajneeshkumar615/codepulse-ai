"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Server,
  Database,
  BrainCircuit,
  ArrowRight,
} from "lucide-react";

interface ArchitectureFlowProps {
  framework: string;
  language: string;
  database: string;
  aiProvider: string;
}

export default function ArchitectureFlow({
  framework,
  language,
  database,
  aiProvider,
}: ArchitectureFlowProps) {
  const nodes = [
    {
      title: "Repository",
      subtitle: language,
      icon: Globe,
    },
    {
      title: "Application",
      subtitle: framework,
      icon: Server,
    },
    {
      title: "Database",
      subtitle: database,
      icon: Database,
    },
    {
      title: "AI Intelligence",
      subtitle: aiProvider,
      icon: BrainCircuit,
    },
  ];

  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <div className="mb-8">
        <h2 className="text-xl font-semibold">
          Architecture Flow
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          High-level engineering architecture detected during repository analysis.
        </p>
      </div>

      <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
        {nodes.map((node, index) => {
          const Icon = node.icon;

          return (
            <div
              key={node.title}
              className="flex items-center"
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  y: -4,
                }}
                className="flex w-56 flex-col items-center rounded-2xl border border-border bg-background/40 p-5 transition-all"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10">
                  <Icon className="h-7 w-7 text-blue-400" />
                </div>

                <h3 className="font-semibold">
                  {node.title}
                </h3>

                <p className="mt-2 text-center text-sm text-muted-foreground">
                  {node.subtitle}
                </p>
              </motion.div>

              {index !== nodes.length - 1 && (
                <ArrowRight className="mx-4 hidden text-muted-foreground lg:block" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}