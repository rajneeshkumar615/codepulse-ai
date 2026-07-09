export interface AIInsight {
  summary: string;
  complexity: "Low" | "Medium" | "High";
  score: number;
  suggestions: string[];
  risks: string[];
}
export function generateAIInsights(input: {
  framework: string | null;
  language: string | null;
  packageManager: string | null;
  docker: boolean;
  prisma: boolean;
  testing: string | null;
  ci: string | null;
  architecture?: any;
  metrics?: {
    totalFiles?: number;
    testRatio?: number;
    documentationFiles?: number;
    estimatedSize?: string;
  };
}): AIInsight {
  const scoreBase = 50;

  let score = scoreBase;

  // boost score
  if (input.docker) score += 10;
  if (input.ci) score += 10;
  if (input.testing) score += 10;
  if (input.prisma) score += 5;

  // architecture bonus
  if (input.architecture?.type === "Monorepo") score += 10;
  if (input.architecture?.type === "Full-stack Application") score += 5;

  // clamp
  score = Math.max(0, Math.min(100, score));

  const complexity =
    score < 40 ? "Low" : score < 75 ? "Medium" : "High";

  const summaryParts = [
    input.framework,
    input.language,
    input.architecture?.type,
  ].filter(Boolean);

  const summary =
    summaryParts.length > 0
      ? `This is a ${summaryParts.join(" ")} project.`
      : "Project structure could not be clearly identified.";

  const suggestions: string[] = [];

  if (!input.docker) suggestions.push("Add Docker support for consistent deployment");
  if (!input.ci) suggestions.push("Add CI/CD pipeline (GitHub Actions recommended)");
  if (!input.testing) suggestions.push("Add unit testing framework like Jest or Vitest");
  if (!input.prisma) suggestions.push("Consider using Prisma for database layer");

  const risks: string[] = [];

  if (!input.ci) risks.push("No CI/CD pipeline detected");
  if (!input.testing) risks.push("No testing framework detected");
  if (!input.docker) risks.push("Deployment inconsistency risk");

  return {
    summary,
    complexity,
    score,
    suggestions,
    risks,
  };
}