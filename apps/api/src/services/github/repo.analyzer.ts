import { analyzeRepository as enrichAnalysis } from "../analysis/analysis.service";
import { generateAIInsights } from "../ai/ai.engine";
import { analyzeIntelligence } from "../intelligence/analyzer";

export function analyzeRepositoryTree(files: string[]) {
  const intelligence = analyzeIntelligence(files);

  const base = enrichAnalysis({
    ...intelligence.repository,
    architecture: intelligence.architecture,
  });

  const ai = generateAIInsights({
    ...base,
    architecture: intelligence.architecture,
    metrics: intelligence.metrics,
  });

  return {
    ...base,
    repository: intelligence.repository,
    architecture: intelligence.architecture,
    metrics: intelligence.metrics,
    ai,
  };
}