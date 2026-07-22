"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface Props {
  maturity: {
    level: string;
    reason: string;
  };
}

const LEVELS = [
  "Prototype",
  "Growing",
  "Production",
  "Enterprise",
];

export default function RepositoryMaturityCard({
  maturity,
}: Props) {
  const level = maturity?.level ?? "Prototype";
  const reason =
    maturity?.reason ??
    "Repository maturity estimated from engineering analysis.";

  const activeIndex = LEVELS.findIndex(
    (l) => l.toLowerCase() === level?.toLowerCase()
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-800 bg-slate-950 p-6"
    >
      <h2 className="text-xl font-semibold text-white">
        Repository Maturity
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        AI-estimated engineering maturity level
      </p>

      <div className="mt-10 flex items-center justify-between">
        {LEVELS.map((lvl, index) => (
          <div
            key={lvl}
            className="flex flex-col items-center flex-1"
          >
            <div
              className={`h-5 w-5 rounded-full border-2 transition-all ${
                index <= activeIndex
                  ? "border-emerald-400 bg-emerald-400"
                  : "border-slate-700"
              }`}
            >
              {index <= activeIndex && (
                <CheckCircle2 className="h-5 w-5 text-slate-950" />
              )}
            </div>

            {index !== LEVELS.length - 1 && (
              <div
                className={`h-1 w-full ${
                  index < activeIndex
                    ? "bg-emerald-400"
                    : "bg-slate-800"
                }`}
              />
            )}

            <span className="mt-3 text-xs text-slate-300">
              {lvl}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
        <h3 className="font-medium text-emerald-400">
          {level}
        </h3>

        <p className="mt-2 text-sm leading-7 text-slate-300">
          {reason}
        </p>
      </div>
    </motion.div>
  );
}