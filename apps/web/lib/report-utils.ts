import {
  Globe,
  Brain,
  RefreshCw,
  Download,
  GitBranch,
  ShieldCheck,
  FileText,
} from "lucide-react";

export function buildTrendItems(history: any[]) {
  const latest = history?.[0];
  const previous = history?.[1];

  const metricChange = (key: string) =>
    (latest?.aiReport?.metrics?.[key] ?? 0) -
    (previous?.aiReport?.metrics?.[key] ?? 0);

  if (!latest || !previous) {
    return [
      { title: "Engineering", change: 0 },
      { title: "Security", change: 0 },
      { title: "Performance", change: 0 },
      { title: "Architecture", change: 0 },
      { title: "Testing", change: 0 },
    ];
  }

  return [
    {
      title: "Engineering",
      change:
        (latest.aiReport?.score ?? 0) -
        (previous.aiReport?.score ?? 0),
    },
    {
      title: "Security",
      change: metricChange("security"),
    },
    {
      title: "Performance",
      change: metricChange("performance"),
    },
    {
      title: "Architecture",
      change: metricChange("architecture"),
    },
    {
      title: "Testing",
      change: metricChange("testing"),
    },
  ];
}

export function buildActivities(project: any, analysis: any) {
  const score =
    analysis?.aiReport?.ai?.score ??
    analysis?.aiReport?.score ??
    0;

  const health =
    analysis?.aiReport?.ai?.repositoryHealth ??
    "Healthy";

  return [
    {
      icon: Globe,
      title: `Repository imported • ${project.name}`,
      time: new Date(project.createdAt).toLocaleString(),
      status: "Imported",
    },
    {
      icon: GitBranch,
      title: `Default branch detected • ${
        project.defaultBranch ?? "main"
      }`,
      time: new Date(project.updatedAt).toLocaleString(),
      status: "Detected",
    },
    {
      icon: RefreshCw,
      title: "Repository synchronized with GitHub",
      time: new Date(project.updatedAt).toLocaleString(),
      status: "Synced",
    },
    {
      icon: Brain,
      title: `AI analysis completed • ${score}/100`,
      time: new Date(analysis.createdAt).toLocaleString(),
      status: "Analyzed",
    },
    {
      icon: ShieldCheck,
      title: `${health} repository health detected`,
      time: new Date(analysis.createdAt).toLocaleString(),
      status: health,
    },
    {
      icon: FileText,
      title: "Engineering report generated",
      time: new Date(analysis.createdAt).toLocaleString(),
      status: "Generated",
    },
    {
      icon: Download,
      title: "Export package ready",
      time: new Date(analysis.createdAt).toLocaleString(),
      status: "Ready",
    },
  ];
}