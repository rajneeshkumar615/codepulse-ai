export interface AIInsight {
  summary: string;
  complexity: "Low" | "Medium" | "High";
  score: number;

  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  risks: string[];

  repositoryHealth: "Excellent" | "Good" | "Fair" | "Critical";
  maturity: "Prototype" | "Growing" | "Production" | "Enterprise";
  deploymentReadiness: "Ready" | "Almost Ready" | "Needs Work";
  technicalDebt: "Low" | "Medium" | "High";

  confidence: number;

  roadmap: {
    priority: "Critical" | "High" | "Medium" | "Low";
    title: string;
    effort: "Low" | "Medium" | "High";
    expectedOutcome: string;
    reason: string;
    impact: string;
  }[];
}

export function generateAIInsights(input: {
  framework: string | null;
  language: string | null;
  packageManager: string | null;
  docker: boolean;
  prisma: boolean;
  testing: string | null;
  ci: string | null;
  architecture?: {
    architecture?: string;
    projectType?: string;
    patterns?: string[];
  } | any;
  metrics?: {
    totalFiles?: number;
    testRatio?: number;
    documentationFiles?: number;
    estimatedSize?: string;
  };
}): AIInsight {
  const scoreBase = 50;

  let score = scoreBase;

  if (input.docker) score += 10;
  if (input.ci) score += 10;
  if (input.testing) score += 10;
  if (input.prisma) score += 5;

  const projectType = input.architecture?.projectType;
  const architecture = input.architecture?.architecture;

  if (projectType === "Monorepo") score += 10;

  if (
    projectType === "Full-stack" ||
    projectType === "Backend" ||
    projectType === "Frontend"
  )
    score += 5;

  if (architecture === "Layered") score += 5;

  if (input.metrics?.testRatio && input.metrics.testRatio > 15) score += 5;
  if ((input.metrics?.documentationFiles ?? 0) >= 2) score += 5;

  score = Math.max(0, Math.min(100, score));

  const complexity: "Low" | "Medium" | "High" =
    score < 40 ? "Low" : score < 75 ? "Medium" : "High";

  // ---- Maturity ----
  let maturity: "Prototype" | "Growing" | "Production" | "Enterprise";

  const files = input.metrics?.totalFiles ?? 0;

  if (files > 500) maturity = "Enterprise";
  else if (files > 200) maturity = "Production";
  else if (files > 80) maturity = "Growing";
  else maturity = "Prototype";

  // ---- Repository Health ----
  let repositoryHealth: "Excellent" | "Good" | "Fair" | "Critical";

  if (score >= 85) repositoryHealth = "Excellent";
  else if (score >= 70) repositoryHealth = "Good";
  else if (score >= 50) repositoryHealth = "Fair";
  else repositoryHealth = "Critical";

  const architectureType =
    input.architecture?.projectType ??
    input.architecture?.architecture ??
    "Application";

  // ---- Strengths ----
  const strengths: string[] = [];

  if (input.docker) strengths.push("Dockerized deployment");
  if (input.ci) strengths.push("CI/CD pipeline configured");
  if (input.testing) strengths.push("Testing framework detected");
  if (input.prisma) strengths.push("Modern ORM architecture");
  if (input.metrics?.testRatio && input.metrics.testRatio > 15)
    strengths.push("Good automated test coverage");
  if (projectType === "Monorepo") strengths.push("Well-organized monorepo structure");

  if (strengths.length === 0) {
    strengths.push(
      "Repository has a recognizable project structure."
    );
  }

  // ---- Weaknesses ----
  const weaknesses: string[] = [];

  if (!input.testing) weaknesses.push("No automated testing");
  if (!input.docker) weaknesses.push("No containerization");
  if (!input.ci) weaknesses.push("No CI/CD pipeline");
  if ((input.metrics?.documentationFiles ?? 0) < 2)
    weaknesses.push("Limited documentation");
  if (!input.prisma) weaknesses.push("No structured database/ORM layer detected");

  if (weaknesses.length === 0) {
    weaknesses.push("No major architectural risks detected.");
  }

  // ---- Suggestions ----
  const suggestions: string[] = [];

  if (!input.docker) suggestions.push("Add Docker support for consistent deployment");
  if (!input.ci) suggestions.push("Add CI/CD pipeline (GitHub Actions recommended)");
  if (!input.testing) suggestions.push("Add unit testing framework like Jest or Vitest");
  if (!input.prisma) suggestions.push("Consider using Prisma for database layer");

  // ---- Risks ----
  const risks: string[] = [];

  if (!input.ci) risks.push("No CI/CD pipeline detected");
  if (!input.testing) risks.push("No testing framework detected");
  if (!input.docker) risks.push("Deployment inconsistency risk");

  if (risks.length === 0) {
    risks.push("No significant engineering risks detected.");
  }

  // ---- Deployment Readiness ----
  let deploymentReadiness: "Ready" | "Almost Ready" | "Needs Work";

  if (input.docker && input.ci && input.testing) deploymentReadiness = "Ready";
  else if (input.docker || input.ci) deploymentReadiness = "Almost Ready";
  else deploymentReadiness = "Needs Work";

  // ---- Technical Debt ----
  let technicalDebt: "Low" | "Medium" | "High";

  const missing =
    Number(!input.testing) + Number(!input.docker) + Number(!input.ci);

  if (missing === 0) technicalDebt = "Low";
  else if (missing === 1) technicalDebt = "Medium";
  else technicalDebt = "High";

  // ---- Confidence ----
  let confidence = 40;

  if (input.framework) confidence += 10;
  if (input.language) confidence += 10;
  if (input.packageManager) confidence += 5;
  if (input.architecture) confidence += 10;
  if ((input.metrics?.totalFiles ?? 0) > 50) confidence += 10;
  if (input.testing) confidence += 10;
  if (input.ci) confidence += 10;
  if (input.docker) confidence += 5;

  confidence = Math.min(100, confidence);

  // ---- Roadmap ----
  const roadmap: AIInsight["roadmap"] = [];

  if (!input.testing)
    roadmap.push({
      priority: "High",
      title: "Introduce automated testing",

      effort: "Medium",

      reason:
        "No automated testing framework was detected.",

      expectedOutcome:
        "Repository quality and confidence will increase significantly.",

      impact:
        "Improves reliability and prevents regressions.",
    });

  if (!input.ci)
    roadmap.push({
      priority: "High",
      title: "Configure CI/CD",

      effort: "Medium",

      reason:
        "Repository has no CI pipeline.",

      expectedOutcome:
        "Automatic build and testing.",

      impact:
        "Improves deployment reliability.",
    });

  if (!input.docker)
    roadmap.push({
      priority: "Medium",
      title: "Containerize application",

      effort: "Medium",

      reason:
        "Docker configuration was not detected.",

      expectedOutcome:
        "Consistent runtime across environments.",

      impact:
        "Portable production deployments.",
    });

  if (!input.prisma)
    roadmap.push({
      priority: "Low",
      title: "Improve database layer",

      effort: "Medium",

      reason:
        "No ORM layer was detected.",

      expectedOutcome:
        "Better maintainability.",

      impact:
        "Cleaner database architecture.",
    });

  if ((input.metrics?.documentationFiles ?? 0) < 2) {
    roadmap.push({
      priority: "Medium",
      title: "Improve documentation",

      effort: "Low",

      reason:
        "Documentation coverage is limited.",

      expectedOutcome:
        "Improved maintainability.",

      impact:
        "Better developer onboarding.",
    });
  }

  if ((input.metrics?.testRatio ?? 0) < 10) {
    roadmap.push({
      priority: "High",
      title: "Increase test coverage",

      effort: "High",

      reason:
        "Current test coverage is insufficient.",

      expectedOutcome:
        "More stable software releases.",

      impact:
        "Reduced production bugs.",
    });
  }

  if (roadmap.length === 0) {
    roadmap.push({
      priority: "Low",
      title: "Continue maintenance",

      effort: "Low",

      reason:
        "Repository already follows good engineering practices.",

      expectedOutcome:
        "Long-term stability.",

      impact:
        "Maintain repository quality.",
    });
  }

  // ---- Summary ----
  const summary = `
This repository uses ${input.framework ?? "Unknown"} with ${input.language}.

The repository follows a ${
    architectureType ?? "standard"
  } architecture.

Overall engineering health is ${repositoryHealth}.

Primary focus should be ${
    roadmap[0]?.title ?? "general improvements"
  }.
`;

  return {
    summary,
    complexity,
    score,

    strengths,
    weaknesses,
    suggestions,
    risks,

    repositoryHealth,
    maturity,
    deploymentReadiness,
    technicalDebt,

    confidence,

    roadmap,
  };
}