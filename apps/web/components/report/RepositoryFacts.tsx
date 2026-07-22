"use client";

import {
  Code2,
  Database,
  Package,
  Server,
  GitBranch,
  Layers,
  Cpu,
  TestTube2,
  ShieldCheck,
  Box,
  FileText,
} from "lucide-react";

interface Props {
  analysis: any;
}

const iconMap: Record<string, any> = {
  Framework: Layers,
  Language: Code2,
  Database: Database,
  "Package Manager": Package,
  Deployment: Server,
  Testing: TestTube2,
  Styling: Box,
  Linting: ShieldCheck,
  Runtime: Cpu,
  Authentication: ShieldCheck,
  Docker: Box,
  "CI/CD": GitBranch,
  Files: FileText,
};

export default function RepositoryFacts({
  analysis,
}: Props) {
  const ai = analysis?.ai ?? {};
  const metrics = analysis?.metrics ?? {};

  const facts = [
    { label: "Framework", value: analysis?.framework },
    { label: "Language", value: analysis?.language },
    { label: "Package Manager", value: analysis?.packageManager },
    { label: "Database", value: analysis?.database },
    { label: "Authentication", value: analysis?.auth },
    { label: "Testing", value: analysis?.testing },
    { label: "Deployment", value: analysis?.deployment },
    { label: "Styling", value: analysis?.styling },
    { label: "Linting", value: analysis?.linting },
    { label: "Docker", value: analysis?.docker ? "Detected" : null },
    { label: "CI/CD", value: analysis?.ci },
    { label: "Runtime", value: analysis?.runtime },
    {
      label: "Files",
      value:
        metrics.totalFiles !== undefined
          ? String(metrics.totalFiles)
          : null,
    },
    {
      label: "Documentation",
      value:
        metrics.documentationFiles !== undefined
          ? `${metrics.documentationFiles} files`
          : null,
    },
    {
      label: "Estimated Size",
      value: metrics.estimatedSize,
    },
    {
      label: "Repository Health",
      value: ai.repositoryHealth,
    },
    {
      label: "Maturity",
      value: ai.maturity,
    },
  ].filter((item) => item.value);

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-black">
          Repository Facts
        </h2>

        <p className="mt-1.5 text-sm text-muted-foreground">
          Technologies and engineering characteristics detected during
          repository analysis.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {facts.map((fact) => {
          const Icon = iconMap[fact.label] ?? Layers;

          return (
            <div
              key={fact.label}
              className="min-w-0 rounded-xl border-2 border-border bg-background/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/30"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-base font-bold">{fact.label}</p>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-500/10">
                  <Icon className="h-6 w-6 text-blue-500" />
                </div>
              </div>

              <h3 className="mt-3 truncate text-3xl font-extrabold leading-none">
                {fact.value}
              </h3>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-blue-500/10">
                <div className="h-full w-full rounded-full bg-blue-500" />
              </div>

              <p className="mt-2.5 text-sm text-muted-foreground">
                Repository Detail
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}