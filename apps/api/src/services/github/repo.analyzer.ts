import { analyzeRepository as enrichAnalysis } from "../analysis/analysis.service";
import { generateAIInsights } from "../ai/ai.engine";
import { analyzeIntelligence } from "../intelligence/analyzer";

export function analyzeRepositoryTree(files: string[]) {
  // Run deterministic repository intelligence
  const intelligence = analyzeIntelligence(files);

  // Repository enrichment
  const base = enrichAnalysis({
    ...intelligence.repository,
    architecture: intelligence.architecture,
    metrics: intelligence.metrics,
  });

  // Generate deterministic AI insights
  const ai = generateAIInsights({
    framework: intelligence.repository.framework,
    language: intelligence.repository.language,
    packageManager: intelligence.repository.packageManager,

    docker: intelligence.repository.docker,
    prisma: intelligence.repository.prisma,

    testing: intelligence.repository.testing,
    ci: intelligence.repository.ci,

    architecture: intelligence.architecture,
    metrics: intelligence.metrics,
  });

  return {
    // Engineering score
    score: intelligence.score,
    complexity: base.complexity,
    summary: intelligence.summary,

    // Deterministic repository analysis
    repository: intelligence.repository,
    architecture: intelligence.architecture,
    metrics: intelligence.metrics,

    // AI helper insights (non-LLM)
    ai,

    // Helpful metadata
    repositoryHealth: {
      score: base.score,
      complexity: base.complexity,
      totalFiles: files.length,
      generatedAt: new Date().toISOString(),
    },
  };
}