export interface ScoreInput {
  repository: {
    framework: string | null;
    language: string | null;
    database: string | null;
    docker: boolean;
    ci: string | null;
    testing: string | null;
    auth: string | null;
  };

  architecture?: {
    architecture: string | null;
  };

  metrics?: {
    documentationFiles: number;
    testRatio: number;
  };
}

export function calculateIntelligenceScore(
  input: ScoreInput
): number {
  let score = 40;

  const { repository, architecture, metrics } = input;

  if (repository.framework) score += 10;
  if (repository.language === "TypeScript") score += 10;
  if (repository.database) score += 5;
  if (repository.docker) score += 5;
  if (repository.ci) score += 5;
  if (repository.testing) score += 5;
  if (repository.auth) score += 5;

  if (architecture?.architecture) score += 5;

  if (metrics?.documentationFiles) score += 3;

  if (metrics?.testRatio && metrics.testRatio > 10) {
    score += 2;
  }

  return Math.min(score, 100);
}