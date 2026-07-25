import { analyzeRepository } from "./repository";
import { analyzeArchitecture } from "./architecture";
import { analyzeMetrics } from "./metrics";
import { calculateIntelligenceScore } from "./score";
import { generateIntelligenceSummary } from "./summary";

export interface IntelligenceResult {
  repository: ReturnType<typeof analyzeRepository>;
  architecture: ReturnType<typeof analyzeArchitecture>;
  metrics: ReturnType<typeof analyzeMetrics>;
  score: number;
  summary: string;

  metadata: {
    analyzedAt: string;
    totalFiles: number;
  };
}

export function analyzeIntelligence(
  files: string[]
): IntelligenceResult {
  const repository = analyzeRepository(files);

  const architecture = analyzeArchitecture(files);

  const metrics = analyzeMetrics(files);

  const score = calculateIntelligenceScore({
    repository,
    architecture,
    metrics,
  });

  const summary = generateIntelligenceSummary({
    repository,
    architecture,
  });

  return {
    repository,
    architecture,
    metrics,
    score,
    summary,

    metadata: {
      analyzedAt: new Date().toISOString(),
      totalFiles: files.length,
    },
  };
}