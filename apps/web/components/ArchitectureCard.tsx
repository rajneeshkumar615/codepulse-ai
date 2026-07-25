"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Boxes,
  ChevronDown,
  LayoutDashboard,
  Layers,
  Database,
  Globe,
  Server,
  GitBranch,
} from "lucide-react";

interface ArchitectureCardProps {
  architecture: any;
  complexity:
    | string
    | {
        level?: string;
        totalFiles?: number;
        totalFolders?: number;
        duplicatedFiles?: number;
        averageComplexity?: string;
      };
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: any;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-3">
      <div className="flex items-center gap-3">
        <Icon size={16} className="text-primary" />
        <span className="text-sm text-muted-foreground">
          {label}
        </span>
      </div>

      <span className="font-medium text-foreground">
        {value ?? "Unknown"}
      </span>
    </div>
  );
}

export default function ArchitectureCard({
  architecture,
  complexity,
}: ArchitectureCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-border bg-card p-6"
    >
      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <Boxes
              size={18}
              className="text-primary"
            />
          </div>

          <div className="text-left">
            <h2 className="font-semibold">
              Architecture Intelligence
            </h2>

            <p className="text-xs text-muted-foreground">
              AI-generated analysis of repository structure
            </p>
          </div>
        </div>

        <motion.div
          animate={{
            rotate: expanded ? 180 : 0,
          }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            className="overflow-hidden"
          >
            <div className="mt-6 grid gap-4 md:grid-cols-2">

              <Row
                icon={LayoutDashboard}
                label="Project Type"
                value={architecture?.projectType}
              />

              <Row
                icon={Layers}
                label="Architecture"
                value={architecture?.architecture}
              />

              <Row
                icon={Globe}
                label="Frontend"
                value={architecture?.frontend}
              />

              <Row
                icon={Server}
                label="Backend"
                value={architecture?.backend ?? "None"}
              />

              <Row
                icon={GitBranch}
                label="API Style"
                value={architecture?.apiStyle}
              />

              <Row
                icon={Database}
                label="Patterns"
                value={
                  architecture?.patterns?.join(", ") ??
                  "Unknown"
                }
              />

              <Row
                icon={Boxes}
                label="Monorepo"
                value={
                  architecture?.monorepo
                    ? "Yes"
                    : "No"
                }
              />

              <Row
                icon={Boxes}
                label="Complexity"
                value={
                  typeof complexity === "string"
                    ? complexity
                    : complexity?.level ?? "Unknown"
                }
              />

              {typeof complexity === "object" && (
                <>
                  <Row
                    icon={Database}
                    label="Files"
                    value={complexity.totalFiles}
                  />

                  <Row
                    icon={Database}
                    label="Folders"
                    value={complexity.totalFolders}
                  />

                  <Row
                    icon={Database}
                    label="Duplicated Files"
                    value={complexity.duplicatedFiles}
                  />

                  <Row
                    icon={Database}
                    label="Average Complexity"
                    value={complexity.averageComplexity}
                  />
                </>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}