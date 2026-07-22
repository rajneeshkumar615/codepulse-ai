"use client";

import { motion } from "framer-motion";
import { Loader2, BrainCircuit } from "lucide-react";

export default function LoadingAnalysis() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-md rounded-3xl border border-border bg-card p-8"
      >
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-blue-500/10 p-4">
            <BrainCircuit className="h-8 w-8 text-blue-500" />
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Analyzing Repository
            </h2>

            <p className="text-sm text-muted-foreground">
              Building your engineering intelligence...
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-5">

          {[
            "Loading repository",
            "Parsing source code",
            "Running AI analysis",
            "Generating report",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >
              <Loader2 className="h-4 w-4 animate-spin text-blue-500" />

              <span className="text-sm text-muted-foreground">
                {item}
              </span>
            </div>
          ))}

        </div>
      </motion.div>
    </div>
  );
}