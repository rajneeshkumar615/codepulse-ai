import { analyzeRepository as enrichAnalysis } from "../analysis/analysis.service";
import { generateAIInsights } from "../ai/ai.engine";
import { analyzeIntelligence } from "../intelligence/analyzer";

export function analyzeRepositoryTree(files: string[]) {
  // Run deterministic repository intelligence
  const intelligence = analyzeIntelligence(files);

  console.log("========== REPOSITORY ==========");
  console.log(JSON.stringify(intelligence.repository, null, 2));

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

  const graph = {
    nodes: [
      {
        id: "repository",
        x: 400,
        y: 90,
        z: 1,
        tier: "core",
        importance: 1,
        status: intelligence.score >= 80 ? "healthy" : "warning",
        label: "Repository",
      },
      {
        id: "architecture",
        x: 220,
        y: 220,
        z: 0.9,
        tier: "service",
        importance: 0.9,
        status: "healthy",
        label: "Architecture",
      },
      {
        id: "security",
        x: 580,
        y: 220,
        z: 0.9,
        tier: "service",
        importance: 0.9,
        status:
          intelligence.metrics.security >= 70
            ? "healthy"
            : "warning",
        label: "Security",
      },
      {
        id: "performance",
        x: 220,
        y: 380,
        z: 0.7,
        tier: "utility",
        importance: 0.8,
        status: "healthy",
        label: "Performance",
      },
      {
        id: "quality",
        x: 580,
        y: 380,
        z: 0.7,
        tier: "utility",
        importance: 0.8,
        status: "healthy",
        label: "Quality",
      },
    ],

    edges: [
      { from: "repository", to: "architecture", weight: 3 },
      { from: "repository", to: "security", weight: 3 },
      { from: "architecture", to: "performance", weight: 2 },
      { from: "security", to: "quality", weight: 2 },
    ],
  };

  const repositoryFacts = {
    frameworks: intelligence.repository.framework
      ? [intelligence.repository.framework]
      : [],
    languages: intelligence.repository.language
      ? [intelligence.repository.language]
      : [],
    databases: intelligence.repository.database
      ? [intelligence.repository.database]
      : [],
    deployment: intelligence.repository.deployment
      ? [intelligence.repository.deployment]
      : [],
    testing: intelligence.repository.testing
      ? [intelligence.repository.testing]
      : [],
    ci: intelligence.repository.ci
      ? [intelligence.repository.ci]
      : [],
    packageManager:
      intelligence.repository.packageManager ?? "",
    confidence: "High",
  };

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

    // Graph data for HeroIntelligenceCanvas
    graph,

    // Structured repository facts for AI context
    repositoryFacts,

    // Helpful metadata
    repositoryHealth: {
      score: base.score,
      complexity: base.complexity,
      totalFiles: files.length,
      generatedAt: new Date().toISOString(),
    },
  };
}