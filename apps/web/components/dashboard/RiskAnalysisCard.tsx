"use client";

import { motion } from "framer-motion";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  ServerCrash,
} from "lucide-react";

interface Props {
  risk: {
    highestRisk: string;
    technicalDebt: string;
    deploymentReadiness: string;
    overall: string;
  };
}

export default function RiskAnalysisCard({ risk }: Props) {
  const highestRisk = risk?.highestRisk ?? "No major risks detected.";
  const technicalDebt = risk?.technicalDebt ?? "Unknown";
  const deploymentReadiness = risk?.deploymentReadiness ?? "Unknown";
  const overall = risk?.overall ?? "Unknown";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl border border-border bg-card p-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,.06),transparent_45%)]" />

      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-red-500/15 p-3">
            <ShieldAlert className="h-6 w-6 text-red-400" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Risk Analysis
            </h2>

            <p className="text-sm text-muted-foreground">
              AI production readiness assessment
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">

          <div className="rounded-2xl border border-border bg-background/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/20">
            <div className="mb-3 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <h3 className="font-medium text-foreground">
                Highest Risk
              </h3>
            </div>

            <span className="mb-3 inline-flex rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-400">
              High Risk
            </span>

            <p className="text-sm leading-6 text-foreground/80">
              {highestRisk}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/20">
            <div className="mb-3 flex items-center gap-2">
              <ServerCrash className="h-5 w-5 text-orange-400" />
              <h3 className="font-medium text-foreground">
                Technical Debt
              </h3>
            </div>

            <span className="mb-3 inline-flex rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-400">
              Technical Debt
            </span>

            <p className="text-sm leading-6 text-foreground/80">
              {technicalDebt}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/20">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <h3 className="font-medium text-foreground">
                Deployment Readiness
              </h3>
            </div>

            <span className="mb-3 inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
              Deployment Ready
            </span>

            <p className="text-sm leading-6 text-foreground/80">
              {deploymentReadiness}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-background/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/20">
            <div className="mb-3 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-violet-400" />
              <h3 className="font-medium text-foreground">
                Overall Assessment
              </h3>
            </div>

            <span className="mb-3 inline-flex rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400">
              Overall
            </span>

            <p className="text-sm leading-6 text-foreground/80">
              {overall}
            </p>
          </div>

        </div>

        <div className="mt-8 rounded-2xl border border-border bg-background/40 p-5">
          <h3 className="font-semibold text-foreground">
            Engineering Recommendation
          </h3>

          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Address the highest-risk items first, reduce technical debt, and resolve deployment blockers before introducing new features. This will improve long-term maintainability and production readiness.
          </p>
        </div>
      </div>
    </motion.div>
  );
}