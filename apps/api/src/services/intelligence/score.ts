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
    documentationCoverage: number;

    testRatio: number;
    testing?: number;

    maintainability: number;
    architecture: number;
    security: number;
    performance: number;

    devOpsMaturity: number;
    codeOrganization: number;
    repositoryHealth: number;

    averageComplexity?: number;
    duplicatedFiles?: number;

    totalFiles?: number;
  };
}

export function calculateIntelligenceScore(
  input: ScoreInput
): number {
  const { repository, metrics } = input;

  let score = 0;

  // ---------- Weighted Metrics ----------
  const maintainability = metrics?.maintainability ?? 0;
  const architectureScore = metrics?.architecture ?? 0;
  const security = metrics?.security ?? 0;
  const performance = metrics?.performance ?? 0;
  const testing = metrics?.testing ?? 0;
  const documentation = metrics?.documentationCoverage ?? 0;
  const devOps = metrics?.devOpsMaturity ?? 0;
  const organization = metrics?.codeOrganization ?? 0;

  score =
    maintainability * 0.22 +
    architectureScore * 0.18 +
    security * 0.15 +
    performance * 0.15 +
    testing * 0.10 +
    documentation * 0.08 +
    devOps * 0.07 +
    organization * 0.05;

  // ---------- Engineering Bonuses ----------
  if (repository.framework) score += 2;

  if (repository.language === "TypeScript") score += 2;

  if (repository.auth) score += 2;

  if (repository.database) score += 2;

  if (repository.docker) score += 2;

  if (repository.ci) score += 2;

  if (repository.testing) score += 2;

  // ---------- Penalties ----------
  if ((metrics?.duplicatedFiles ?? 0) > 20)
    score -= 8;

  if ((metrics?.averageComplexity ?? 0) > 8)
    score -= 6;

  if ((metrics?.documentationCoverage ?? 0) < 10)
    score -= 4;

  // ---------- Normalize ----------
  score = Math.max(
    0,
    Math.min(100, Math.round(score))
  );

  return score;
}