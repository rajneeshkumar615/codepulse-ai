import type {
  RepoStatus,
  GraphNode,
  GraphEdge,
  NodeInsight,
} from "@/components/dashboard/hero/HeroIntelligenceCanvas";

interface HeroInput {
  project: any;
  analysis: any;
}

export function buildHeroData({
  project,
  analysis,
}: HeroInput) {
  const report =
    analysis?.aiReport ??
    analysis?.report ??
    analysis ??
    {};

  const metrics = {
    repositories: 1,
    healthScore: report.score ?? 0,
    criticalRisks:
      report.security?.length ??
      report.riskAnalysis?.criticalRisks ??
      0,
  };

  // ---------- Build nodes ----------
  const nodes: GraphNode[] = [
    {
      id: "repo",
      x: 400,
      y: 120,
      z: 1,
      tier: "core",
      importance: 1,
      status: "healthy",
      label: project?.name ?? "Repository",
    },
    {
      id: "architecture",
      x: 250,
      y: 260,
      z: 0.8,
      tier: "service",
      importance: 0.9,
      status: "healthy",
      label: "Architecture",
    },
    {
      id: "security",
      x: 550,
      y: 260,
      z: 0.8,
      tier: "service",
      importance: 0.9,
      status:
        (report.security?.length ?? 0) > 0
          ? "warning"
          : "healthy",
      label: "Security",
    },
    {
      id: "performance",
      x: 250,
      y: 420,
      z: 0.6,
      tier: "utility",
      importance: 0.8,
      status: "healthy",
      label: "Performance",
    },
    {
      id: "quality",
      x: 550,
      y: 420,
      z: 0.6,
      tier: "utility",
      importance: 0.8,
      status: "healthy",
      label: "Quality",
    },
  ];

  // ---------- Build edges ----------
  const edges: GraphEdge[] = [
    { from: "repo", to: "architecture", weight: 3 },
    { from: "repo", to: "security", weight: 3 },
    { from: "architecture", to: "performance", weight: 2 },
    { from: "security", to: "quality", weight: 2 },
  ];

  // ---------- Build insights ----------
  const insights: NodeInsight[] = [];

  (report.strengths ?? []).slice(0, 3).forEach((s: string) =>
    insights.push({
      nodeId: "architecture",
      observation: s,
      impact: "Positive engineering signal.",
      recommendation: "Maintain current implementation.",
    })
  );

  (report.weaknesses ?? []).slice(0, 3).forEach((w: string) =>
    insights.push({
      nodeId: "security",
      observation: w,
      impact: "Potential engineering issue.",
      recommendation: "Review and improve this area.",
    })
  );

  const score = report.score ?? 0;

  let status: RepoStatus = "critical";

  if (score >= 85) status = "healthy";
  else if (score >= 60) status = "warning";

  return {
    repositoryName: project?.name,
    metrics,
    nodes,
    edges,
    insights,
    status,
    lastAnalyzed: analysis?.createdAt
      ? new Date(analysis.createdAt).toLocaleString()
      : "Unknown",
  };
}