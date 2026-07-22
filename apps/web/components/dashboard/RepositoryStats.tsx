"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animation";
import ReportStatCard from "@/components/ReportStatCard";

interface Props {
  analysis: any;
  score: number;
}

export default function RepositoryStats({
  analysis,
  score,
}: Props) {
  const ai = analysis?.aiReport?.ai ?? {};

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
    >
      <ReportStatCard
        title="Engineering Score"
        value={`${score}/100`}
      />

      <ReportStatCard
        title="Repository Health"
        value={ai.repositoryHealth ?? "Unknown"}
      />

      <ReportStatCard
        title="Maturity"
        value={ai.maturity ?? "Unknown"}
      />

      <ReportStatCard
        title="Framework"
        value={analysis?.framework ?? "Unknown"}
      />

      <ReportStatCard
        title="Language"
        value={analysis?.language ?? "Unknown"}
      />

      <ReportStatCard
        title="Package Manager"
        value={analysis?.packageManager ?? "Unknown"}
      />

      <ReportStatCard
        title="Testing"
        value={analysis?.testing ?? "Not detected"}
      />

      <ReportStatCard
        title="Deployment"
        value={analysis?.deployment ?? "Unknown"}
      />

      <ReportStatCard
        title="Linting"
        value={analysis?.linting ?? "Unknown"}
      />

      <ReportStatCard
        title="Confidence"
        value={
          ai.confidence !== undefined
            ? `${ai.confidence}%`
            : "Unknown"
        }
      />
    </motion.div>
  );
}