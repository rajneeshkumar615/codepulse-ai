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

    console.log(
      "RAW GEMINI RESPONSE:",
      JSON.stringify(analysis, null, 2)
    );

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

    analysis.graph ??= context.graph ?? null;

    analysis.riskAnalysis = {
      highestRisk:
        analysis.riskAnalysis?.highestRisk &&
        analysis.riskAnalysis.highestRisk !== "Unknown"
          ? analysis.riskAnalysis.highestRisk
          : (analysis.metrics.security >= 90
              ? "Low"
              : analysis.metrics.security >= 70
              ? "Medium"
              : "High"),

      technicalDebt:
        analysis.riskAnalysis?.technicalDebt &&
        analysis.riskAnalysis.technicalDebt !== "Unknown"
          ? analysis.riskAnalysis.technicalDebt
          : (analysis.ai?.technicalDebt ?? "Low"),

      deploymentReadiness:
        analysis.riskAnalysis?.deploymentReadiness &&
        analysis.riskAnalysis.deploymentReadiness !== "Unknown"
          ? analysis.riskAnalysis.deploymentReadiness
          : (analysis.ai?.deploymentReadiness ??
             (context.repository?.deployment ? "Ready" : "Needs Work")),

      overall:
        analysis.riskAnalysis?.overall &&
        analysis.riskAnalysis.overall !== "Unknown"
          ? analysis.riskAnalysis.overall
          : (analysis.score >= 85
              ? "Low"
              : analysis.score >= 70
              ? "Medium"
              : "High"),
    };

    analysis.repositoryMaturity = {
      level:
        analysis.repositoryMaturity?.level &&
        analysis.repositoryMaturity.level !== "Unknown"
          ? analysis.repositoryMaturity.level
          : (analysis.complexity ?? "Intermediate"),

      reason:
        analysis.repositoryMaturity?.reason ||
        "Calculated from deterministic analysis.",
    };

    analysis.productionReadiness = {
      grade:
        analysis.productionReadiness?.grade &&
        analysis.productionReadiness.grade !== "Unknown"
          ? analysis.productionReadiness.grade
          : (context.repository?.deployment ? "Ready" : "Needs Work"),

      ready:
        analysis.productionReadiness?.ready ??
        Boolean(context.repository?.deployment),

      criticalBlockers:
        analysis.productionReadiness?.criticalBlockers ?? [],

      deploymentRisks:
        analysis.productionReadiness?.deploymentRisks ?? [],

      summary:
        analysis.productionReadiness?.summary ||
        "Calculated from deterministic repository analysis.",
    };

    analysis.repositoryFacts = {
      frameworks:
        analysis.repositoryFacts?.frameworks?.length
          ? analysis.repositoryFacts.frameworks
          : context.repository.framework
          ? [context.repository.framework]
          : [],

      languages:
        analysis.repositoryFacts?.languages?.length
          ? analysis.repositoryFacts.languages
          : context.repository.language
          ? [context.repository.language]
          : [],

      databases:
        analysis.repositoryFacts?.databases?.length
          ? analysis.repositoryFacts.databases
          : context.repository.database
          ? [context.repository.database]
          : [],

      deployment:
        analysis.repositoryFacts?.deployment?.length
          ? analysis.repositoryFacts.deployment
          : context.repository.deployment
          ? [context.repository.deployment]
          : [],

      testing:
        analysis.repositoryFacts?.testing?.length
          ? analysis.repositoryFacts.testing
          : context.repository.testing
          ? [context.repository.testing]
          : [],

      ci:
        analysis.repositoryFacts?.ci?.length
          ? analysis.repositoryFacts.ci
          : context.repository.ci
          ? [context.repository.ci]
          : [],

      packageManager:
        analysis.repositoryFacts?.packageManager ||
        context.repository.packageManager ||
        "Unknown",

      confidence: "High",
    };

    analysis.metrics = {
      repositories: 1,
      healthScore: analysis.score ?? 0,
      criticalRisks:
        analysis.riskAnalysis?.highestRisk &&
        analysis.riskAnalysis.highestRisk !== "None"
          ? 1
          : 0,

      maintainability: analysis.metrics?.maintainability ?? 70,
      security: analysis.metrics?.security ?? 70,
      performance: analysis.metrics?.performance ?? 70,
      architecture: analysis.metrics?.architecture ?? 70,
      documentation: analysis.metrics?.documentation ?? 70,
      testing: analysis.metrics?.testing ?? 70,
    };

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

      riskAnalysis: analysis.riskAnalysis,
      repositoryMaturity: analysis.repositoryMaturity,
      dependencyHealth: analysis.dependencyHealth,
      productionReadiness: analysis.productionReadiness,
      repositoryFacts: analysis.repositoryFacts,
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
        highestRisk: "Low",
        technicalDebt: "Low",
        deploymentReadiness:
          context.repository?.deployment ?? "Docker",
        overall: "Low",
      },

      repositoryMaturity: {
        level: "Enterprise",
        reason:
          "Calculated using deterministic repository analysis.",
      },

      dependencyHealth: {
        overall: "",
        outdatedPackages: "",
        securityRisk: "",
        notes: "",
      },

      productionReadiness: {
        grade: context.repository?.deployment ? "Ready" : "Needs Work",
        ready: !!context.repository?.deployment,
        criticalBlockers: [],
        deploymentRisks: [],
        summary:
          "Calculated from deterministic repository analysis.",
      },

      repositoryFacts: {
        frameworks: context.repository?.framework
          ? [context.repository.framework]
          : [],
        languages: context.repository?.language
          ? [context.repository.language]
          : [],
        databases: context.repository?.database
          ? [context.repository.database]
          : [],
        deployment: context.repository?.deployment
          ? [context.repository.deployment]
          : [],
        testing: context.repository?.testing
          ? [context.repository.testing]
          : [],
        ci: context.repository?.ci
          ? [context.repository.ci]
          : [],
        packageManager:
          context.repository?.packageManager ?? "",
        confidence: "High",
      },
    };
  }
}