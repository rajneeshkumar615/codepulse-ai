import { prisma } from "../../utils/prisma";
import { Prisma } from "@prisma/client";

export interface RepositoryAnalysis {
  framework: string | null;
  language: string | null;
  packageManager: string | null;

  docker: boolean;
  prisma: boolean;

  testing: string | null;
  ci: string | null;

  database: string | null;
  auth: string | null;

  styling: string | null;
  deployment: string | null;
  linting: string | null;

  architecture?: unknown;
}

export function calculateRepositoryScore(info: RepositoryAnalysis) {
  let score = 40;

  if (info.framework) score += 10;
  if (info.language === "TypeScript") score += 10;
  if (info.database) score += 10;
  if (info.docker) score += 5;
  if (info.ci) score += 5;
  if (info.testing) score += 5;
  if (info.packageManager === "pnpm") score += 5;
  if (info.auth) score += 10;

  return Math.min(score, 100);
}

export function repositoryComplexity(score: number) {
  if (score < 50) return "Beginner";
  if (score < 75) return "Intermediate";
  return "Advanced";
}

export function generateSummary(info: RepositoryAnalysis) {
  const parts: string[] = [];

  if (info.framework) {
    parts.push(`${info.framework} application`);
  }

  if (info.language) {
    parts.push(`written in ${info.language}`);
  }

  if (info.database) {
    parts.push(`using ${info.database}`);
  }

  if (info.auth) {
    parts.push(`${info.auth} authentication`);
  }

  if (info.docker) {
    parts.push("Docker ready");
  }

  if (info.ci) {
    parts.push(`${info.ci} CI`);
  }

  return parts.join(", ");
}

export function analyzeRepository(info: RepositoryAnalysis) {
  const score = calculateRepositoryScore(info);

  return {
    ...info,
    score,
    complexity: repositoryComplexity(score),
    summary: generateSummary(info),
  };
}

// Save analysis result into database
export async function saveAnalysis(
  projectId: string,
  data: {
    framework: string | null;
    language: string | null;
    packageManager: string | null;
    styling: string | null;
    testing: string | null;
    deployment: string | null;
    linting: string | null;
    aiReport?: Prisma.InputJsonValue;
  }
) {
  return prisma.analysis.create({
    data: {
      projectId,

      framework: data.framework,
      language: data.language,
      packageManager: data.packageManager,

      styling: data.styling,
      testing: data.testing,
      deployment: data.deployment,
      linting: data.linting,

      aiReport: data.aiReport,
    },
  });
}

// Get the latest saved analysis for a project
export async function getLatestAnalysis(projectId: string) {
  return prisma.analysis.findFirst({
    where: {
      projectId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}