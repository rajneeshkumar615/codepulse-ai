import type { RepoStatus } from "@/components/dashboard/hero/HeroIntelligenceCanvas";

interface HeroInput {
  project: any;
  analysis: any;
}

export function buildHeroData({
  project,
  analysis,
}: HeroInput) {
  const report = analysis?.aiReport ?? {};

  const metrics = report.metrics ?? {};

  const insights = [
    ...(report.strengths ?? []).slice(0, 4),
    ...(report.weaknesses ?? []).slice(0, 2),
  ];

  const nodes = report.graph?.nodes ?? [];

  const edges = report.graph?.edges ?? [];

  const lastAnalyzed = analysis?.createdAt
    ? new Date(analysis.createdAt).toLocaleString()
    : "Unknown";

  const score =
    analysis?.aiReport?.ai?.score ??
    analysis?.aiReport?.score ??
    0;

  let status: RepoStatus = "unknown";

  if (score >= 85) {
    status = "healthy";
  } else if (score >= 60) {
    status = "warning";
  } else {
    status = "critical";
  }

  return {
    repositoryName: project?.name,
    metrics,
    nodes,
    edges,
    insights,
    status,
    lastAnalyzed,
  };
}