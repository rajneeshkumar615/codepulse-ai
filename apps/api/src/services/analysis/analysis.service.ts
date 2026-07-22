import { prisma } from "../../utils/prisma";
import { Prisma } from "@prisma/client";
import { generateAIInsights, AIInsight } from "../ai/ai.engine";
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

  metrics?: {
    totalFiles?: number;
    testRatio?: number;
    documentationFiles?: number;
    estimatedSize?: string;
  };
}

export function calculateRepositoryScore(info: RepositoryAnalysis) {
  let score = 20;

  if (info.framework) score += 15;

  if (info.language === "TypeScript")
    score += 15;

  if (info.database)
    score += 10;

  if (info.auth)
    score += 10;

  if (info.testing)
    score += 10;

  if (info.ci)
    score += 10;

  if (info.docker)
    score += 5;

  if (info.packageManager === "pnpm")
    score += 5;

  return Math.min(score, 100);
}

export function repositoryComplexity(score: number) {
  if (score < 35) return "Prototype";
  if (score < 55) return "Beginner";
  if (score < 75) return "Intermediate";
  if (score < 90) return "Advanced";
  return "Production Grade";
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

  return parts.length
    ? parts.join(", ")
    : "Repository characteristics could not be inferred.";
}

export function analyzeRepository(info: RepositoryAnalysis) {
  const score = calculateRepositoryScore(info);

  const ai: AIInsight = generateAIInsights({
    framework: info.framework,
    language: info.language,
    packageManager: info.packageManager,
    docker: info.docker,
    prisma: info.prisma,
    testing: info.testing,
    ci: info.ci,
    architecture: info.architecture,
    metrics: info.metrics,
  });

  return {
    ...info,
    score,
    complexity: repositoryComplexity(score),
    summary: generateSummary(info),
    ai,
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
    ai?: AIInsight;
    aiReport?: Prisma.InputJsonValue;
    repositoryTree?: Prisma.InputJsonValue;
    importantFiles?: Prisma.InputJsonValue;
    repositoryFiles?: Prisma.InputJsonValue;
  }
) {
  const aiReport: Prisma.InputJsonValue =
    data.aiReport ?? (data.ai as unknown as Prisma.InputJsonValue);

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

      aiReport,

      repositoryTree: data.repositoryTree,
      importantFiles: data.importantFiles,
      repositoryFiles: data.repositoryFiles,
    },
  });
}

// Get the latest saved analysis for a project
export async function getLatestAnalysis(projectId: string) {
  const analyses = await prisma.analysis.findMany({
    where: {
      projectId,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 2,
  });

  const withAI = (record: (typeof analyses)[number] | null) => {
    if (!record) return null;

    return {
      ...record,
      ai: (record.aiReport as unknown as AIInsight) ?? null,
    };
  };

  return {
    current: withAI(analyses[0] ?? null),
    previous: withAI(analyses[1] ?? null),
  };
}