export interface MetricsInfo {
  totalFiles: number;
  totalFolders: number;

  sourceFiles: number;
  testFiles: number;
  configFiles: number;
  documentationFiles: number;

  testRatio: number;
  configRatio: number;

  docker: boolean;
  ci: boolean;

  frontend: boolean;
  backend: boolean;

  estimatedSize: string;

  averageComplexity: number;
  duplicatedFiles: number;

  maintainability: number;
  architecture: number;
  security: number;
  performance: number;
  documentation: number;
  testing: number;

  dependencyCount: number;
  documentationCoverage: number;
  devOpsMaturity: number;
  codeOrganization: number;
  repositoryHealth: number;

  risk: {
    score: number;
    level: "Low" | "Medium" | "High" | "Critical";
    factors: string[];
  };
}

export function analyzeMetrics(
  files: string[]
): MetricsInfo {
  const normalized = files.map((f) => f.toLowerCase());

  const totalFiles = normalized.length;

  const folders = new Set(
    normalized.map((file) => {
      const parts = file.split("/");
      parts.pop();
      return parts.join("/");
    })
  );

  const count = (...patterns: string[]) =>
    normalized.filter((file) =>
      patterns.some((p) => file.includes(p))
    ).length;

  // -----------------------
  // File Counts
  // -----------------------

  const sourceFiles = normalized.filter(file =>
    /\.(ts|tsx|js|jsx|java|py|go|rs|cs)$/.test(file)
  ).length;

  const testFiles = count(
    ".test.",
    ".spec.",
    "__tests__",
    "tests/",
    "__mocks__"
  );

  const configFiles = count(
    ".json",
    ".yaml",
    ".yml",
    "eslint",
    "prettier",
    "tsconfig",
    "turbo",
    "dockerfile",
    "vite.config",
    "next.config"
  );

  const dependencyCount = count(
    "package.json",
    "pnpm-lock.yaml",
    "package-lock.json",
    "yarn.lock"
  );

  const documentationFiles = count(
    "readme",
    ".md",
    "docs/",
    "contributing",
    "license",
    "changelog"
  );

  // -----------------------
  // DevOps
  // -----------------------

  const docker =
    count("dockerfile", "docker-compose") > 0;

  const ci =
    count(
      ".github/workflows",
      ".gitlab-ci",
      "azure-pipelines"
    ) > 0;

  // -----------------------
  // Frontend / Backend
  // -----------------------

  const frontend =
    count(
      "components/",
      "pages/",
      "app/",
      "next.config",
      "vite.config"
    ) > 0;

  const backend =
    count(
      "controllers/",
      "routes/",
      "server.ts",
      "server.js",
      "api/",
      "middleware/",
      "express",
      "nestjs"
    ) > 0;

  // -----------------------
  // Ratios
  // -----------------------

  const testRatio =
    totalFiles === 0
      ? 0
      : Number(
          ((testFiles / totalFiles) * 100).toFixed(2)
        );

  const configRatio =
    totalFiles === 0
      ? 0
      : Number(
          (
            (configFiles / totalFiles) *
            100
          ).toFixed(2)
        );

  // -----------------------
  // Repository Size
  // -----------------------

  let estimatedSize = "Small";

  if (totalFiles >= 500)
    estimatedSize = "Enterprise";
  else if (totalFiles >= 250)
    estimatedSize = "Large";
  else if (totalFiles >= 100)
    estimatedSize = "Medium";

  // -----------------------
  // Heuristic Complexity
  // -----------------------

  let averageComplexity = 2;

  if (totalFiles > 100)
    averageComplexity = 4;

  if (totalFiles > 250)
    averageComplexity = 6;

  if (totalFiles > 500)
    averageComplexity = 8;

  // -----------------------
  // Duplicate estimation
  // -----------------------

  const duplicateNames = new Map<string, number>();

  normalized.forEach((file) => {
    const name =
      file.split("/").pop() ?? file;

    duplicateNames.set(
      name,
      (duplicateNames.get(name) ?? 0) + 1
    );
  });

  const duplicatedFiles = [...duplicateNames.values()]
    .filter((v) => v > 1)
    .reduce((a, b) => a + (b - 1), 0);

  // -----------------------
  // Engineering Scores
  // -----------------------

  const documentationCoverage = Math.min(
    100,
    Math.round(
      (documentationFiles / Math.max(totalFiles, 1)) * 1000
    )
  );

  const documentation = Math.min(
    100,
    documentationCoverage
  );

  const testing =
    sourceFiles === 0
      ? 0
      : Math.min(
          100,
          Math.round((testFiles / sourceFiles) * 100)
        );

  let architecture = 20;

  if (frontend)
    architecture += 25;

  if (backend)
    architecture += 25;

  if (docker)
    architecture += 15;

  if (ci)
    architecture += 15;

  architecture = Math.min(100, architecture);

  let security = 35;

  if (backend)
    security += 20;

  if (ci)
    security += 15;

  if (configFiles >= 5)
    security += 15;

  if (docker)
    security += 15;

  security = Math.min(100, security);

  let performance = 30;

  if (backend)
    performance += 25;

  if (docker)
    performance += 20;

  if (ci)
    performance += 10;

  if (frontend)
    performance += 10;

  performance = Math.min(100, performance);

  let devOpsMaturity = 20;

  if (docker) devOpsMaturity += 30;

  if (ci) devOpsMaturity += 30;

  if (configFiles >= 5) devOpsMaturity += 20;

  devOpsMaturity = Math.min(100, devOpsMaturity);

  let codeOrganization = 30;

  if (sourceFiles > 20) codeOrganization += 20;

  if (frontend) codeOrganization += 15;

  if (backend) codeOrganization += 15;

  if (duplicatedFiles < 5) codeOrganization += 20;

  codeOrganization = Math.min(100, codeOrganization);

  const maintainability = Math.round(
    (
      documentation +
      testing +
      architecture +
      security
    ) / 4
  );

  const repositoryHealth = Math.round(
    (
      maintainability +
      architecture +
      documentation +
      testing +
      devOpsMaturity
    ) / 5
  );

  // -----------------------
  // Engineering Risk
  // -----------------------

  let riskScore = 0;
  const riskFactors: string[] = [];

  // Testing
  if (testing < 20) {
    riskScore += 20;
    riskFactors.push("Very low automated test coverage");
  } else if (testing < 50) {
    riskScore += 10;
    riskFactors.push("Limited automated testing");
  }

  // Documentation
  if (documentation < 30) {
    riskScore += 15;
    riskFactors.push("Poor documentation");
  }

  // Security
  if (security < 50) {
    riskScore += 20;
    riskFactors.push("Weak security posture");
  }

  // Architecture
  if (architecture < 60) {
    riskScore += 15;
    riskFactors.push("Architecture maturity is low");
  }

  // DevOps
  if (!docker) {
    riskScore += 10;
    riskFactors.push("Docker deployment not configured");
  }

  if (!ci) {
    riskScore += 10;
    riskFactors.push("Continuous Integration not configured");
  }

  // Repository health
  if (repositoryHealth < 60) {
    riskScore += 10;
    riskFactors.push("Overall repository health below recommended level");
  }

  riskScore = Math.min(riskScore, 100);

  let riskLevel:
    | "Low"
    | "Medium"
    | "High"
    | "Critical";

  if (riskScore <= 25)
    riskLevel = "Low";
  else if (riskScore <= 50)
    riskLevel = "Medium";
  else if (riskScore <= 75)
    riskLevel = "High";
  else
    riskLevel = "Critical";

  return {
    totalFiles,
    totalFolders: folders.size,

    sourceFiles,
    testFiles,
    configFiles,
    documentationFiles,

    testRatio,
    configRatio,

    docker,
    ci,

    frontend,
    backend,

    estimatedSize,

    averageComplexity,
    duplicatedFiles,

    maintainability,
    architecture,
    security,
    performance,
    documentation,
    testing,

    dependencyCount,

    documentationCoverage,

    devOpsMaturity,

    codeOrganization,

    repositoryHealth,

    risk: {
      score: riskScore,
      level: riskLevel,
      factors: riskFactors,
    },
  };
}