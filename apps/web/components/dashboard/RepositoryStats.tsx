"use client";

import ReportStatCard from "@/components/ReportStatCard";

interface Props {
  analysis: any;
  score: number;
}

export default function RepositoryStats({
  analysis,
  score,
}: Props) {
  return (
    <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

      <ReportStatCard
        title="AI Score"
        value={`${score}/100`}
      />

      <ReportStatCard
        title="Framework"
        value={analysis.framework}
      />

      <ReportStatCard
        title="Language"
        value={analysis.language}
      />

      <ReportStatCard
        title="Package Manager"
        value={analysis.packageManager}
      />

      <ReportStatCard
        title="Testing"
        value={analysis.testing}
      />

      <ReportStatCard
        title="Styling"
        value={analysis.styling}
      />

      <ReportStatCard
        title="Deployment"
        value={analysis.deployment}
      />

      <ReportStatCard
        title="Linting"
        value={analysis.linting}
      />

    </div>
  );
}