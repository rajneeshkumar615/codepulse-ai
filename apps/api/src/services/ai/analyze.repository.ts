import { askGeminiJSON } from "./gemini.service";
import { buildRepositoryPrompt } from "./prompt.builder";

export interface AIRepositoryAnalysis {
  executiveSummary: string;

  summary: string;

  score?: number;

  complexity?: string;

  architecture?: string;

  strengths: string[];

  weaknesses: string[];

  security: string[];

  performance: string[];

  recommendations: {
    title: string;
    priority: string;
    engineeringEffort: string;
    impact: string;
    reason: string;
    description: string;
    expectedOutcome: string;
  }[];

  roadmap: {
    week: string;
    task: string;
  }[];

  metrics?: {
    maintainability: number;
    security: number;
    performance: number;
    architecture: number;
    documentation: number;
    testing: number;
  };

  riskAnalysis: {
    highestRisk: string;
    technicalDebt: string;
    deploymentReadiness: string;
    overall: string;
  };

  repositoryMaturity: {
    level: string;
    reason: string;
  };

  dependencyHealth: {
    overall: string;
    outdatedPackages: string;
    securityRisk: string;
    notes: string;
  };

  engineeringInsights: {
    title: string;
    description: string;
  }[];

  productionReadiness?: {
    grade: string;
    ready: boolean;
    criticalBlockers: string[];
    deploymentRisks: string[];
    summary: string;
  };

  repositoryFacts?: {
    frameworks: string[];
    languages: string[];
    databases: string[];
    deployment: string[];
    testing: string[];
    ci: string[];
    packageManager: string;
    confidence: string;
  };
}

export async function analyzeRepositoryWithAI(
  context: any
): Promise<AIRepositoryAnalysis> {
  const prompt = buildRepositoryPrompt(context);

  try {
    const analysis = await askGeminiJSON(prompt);

    analysis.metrics ??= {
      maintainability: analysis.score ?? 70,
      security: analysis.score ?? 70,
      performance: analysis.score ?? 70,
      architecture: analysis.score ?? 70,
      documentation: analysis.score ?? 70,
      testing: analysis.score ?? 70,
    };

    analysis.score ??= Math.round(
      (
        analysis.metrics.maintainability +
        analysis.metrics.security +
        analysis.metrics.performance +
        analysis.metrics.architecture +
        analysis.metrics.documentation +
        analysis.metrics.testing
      ) / 6
    );

    return {
      ...analysis,
      executiveSummary:
        analysis.executiveSummary ??
        "Executive summary unavailable.",

      summary:
        analysis.summary ??
        "Summary unavailable.",

      strengths: analysis.strengths ?? [],
      weaknesses: analysis.weaknesses ?? [],
      security: analysis.security ?? [],
      performance: analysis.performance ?? [],

      recommendations: analysis.recommendations ?? [],
      roadmap: analysis.roadmap ?? [],

      engineeringInsights:
        analysis.engineeringInsights ?? [],
    };
  } catch (error) {
    console.error("Gemini analysis failed:", error);

    return {
      executiveSummary:
        "AI analysis unavailable. Engineering report generated from deterministic analysis.",

      summary:
        "Gemini could not be reached. The repository was analyzed using the deterministic engine.",

      strengths: [],

      weaknesses: [],

      security: [],

      performance: [],

      recommendations: [],

      roadmap: [],

      engineeringInsights: [],

      riskAnalysis: {
        highestRisk: "Unknown",
        technicalDebt: "Unknown",
        deploymentReadiness: "Unknown",
        overall: "Unknown",
      },

      repositoryMaturity: {
        level: "Unknown",
        reason: "",
      },

      dependencyHealth: {
        overall: "",
        outdatedPackages: "",
        securityRisk: "",
        notes: "",
      },

      productionReadiness: {
        grade: "Unknown",
        ready: false,
        criticalBlockers: [],
        deploymentRisks: [],
        summary: "",
      },

      repositoryFacts: {
        frameworks: [],
        languages: [],
        databases: [],
        deployment: [],
        testing: [],
        ci: [],
        packageManager: "",
        confidence: "Low",
      },
    };
  }
}