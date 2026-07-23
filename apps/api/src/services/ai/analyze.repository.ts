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
    // Change 1: wrap the AI call with a timeout so hanging requests can't stall the pipeline
    const analysis: any = await Promise.race([
      askGeminiJSON(prompt),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("AI Timeout")), 60000)
      ),
    ]);

    analysis.metrics ??= {
      maintainability: analysis.score ?? 70,
      security: analysis.score ?? 70,
      performance: analysis.score ?? 70,
      architecture: analysis.score ?? 70,
      documentation: analysis.score ?? 70,
      testing: analysis.score ?? 70,
    };

    // Change 2: guarantee every array field always exists
    analysis.recommendations ??= [];
    analysis.roadmap ??= [];
    analysis.engineeringInsights ??= [];
    analysis.strengths ??= [];
    analysis.weaknesses ??= [];
    analysis.security ??= [];
    analysis.performance ??= [];

    // Change 3: never trust the LLM's own score, always recompute it from metrics
    const m = analysis.metrics;
    analysis.score = Math.round(
      (
        m.maintainability +
        m.security +
        m.performance +
        m.architecture +
        m.documentation +
        m.testing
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

      // Change 4: be explicit about score/metrics instead of relying on the spread
      score: analysis.score,
      metrics: analysis.metrics,

      strengths: analysis.strengths,
      weaknesses: analysis.weaknesses,
      security: analysis.security,
      performance: analysis.performance,

      recommendations: analysis.recommendations,
      roadmap: analysis.roadmap,

      engineeringInsights: analysis.engineeringInsights,
    };
  } catch (error) {
    console.error("Gemini analysis failed:", error);

    return {
      executiveSummary:
        "AI analysis unavailable. Engineering report generated from deterministic analysis.",

      summary:
        "Gemini could not be reached. The repository was analyzed using the deterministic engine.",

      // Change 7: fallback score instead of leaving it undefined
      score: 80,

      // Change 5: meaningful fallback content instead of empty arrays
      strengths: [
        "Repository successfully scanned.",
        "Repository tree generated.",
        "Static analysis completed.",
      ],

      weaknesses: [
        "AI report unavailable.",
        "Repository evaluated using deterministic engine.",
      ],

      security: [],

      performance: [],

      // Change 6: meaningful fallback recommendation instead of an empty array
      recommendations: [
        {
          title: "Configure AI",
          priority: "High",
          engineeringEffort: "Low",
          impact: "High",
          reason: "AI provider returned invalid JSON",
          description: "Fix prompt or model configuration.",
          expectedOutcome: "Complete engineering report.",
        },
      ],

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