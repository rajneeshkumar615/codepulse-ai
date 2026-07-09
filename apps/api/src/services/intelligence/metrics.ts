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
}

export function analyzeMetrics(
  files: string[]
): MetricsInfo {
  const totalFiles = files.length;

  const folders = new Set(
    files.map((file) => {
      const parts = file.split("/");
      parts.pop();
      return parts.join("/");
    })
  );

  const count = (patterns: string[]) =>
    files.filter((file) =>
      patterns.some((pattern) =>
        file.toLowerCase().includes(pattern)
      )
    ).length;

  const sourceFiles = count([
    "src/",
    "app/",
    "pages/",
    "components/",
  ]);

  const testFiles = count([
    ".test.",
    ".spec.",
    "__tests__",
  ]);

  const configFiles = count([
    "config",
    ".json",
    ".yaml",
    ".yml",
    "eslint",
    "prettier",
  ]);

  const documentationFiles = count([
    "readme",
    "docs/",
    ".md",
  ]);

  const docker = count([
    "dockerfile",
    "docker-compose",
  ]) > 0;

  const ci = count([
    ".github/workflows",
    ".gitlab-ci",
  ]) > 0;

  const frontend = count([
    "components/",
    "next.config",
    "vite.config",
  ]) > 0;

  const backend = count([
    "controllers/",
    "routes/",
    "server.ts",
    "api/",
  ]) > 0;

  const testRatio =
    totalFiles === 0
      ? 0
      : Number(((testFiles / totalFiles) * 100).toFixed(2));

  const configRatio =
    totalFiles === 0
      ? 0
      : Number(((configFiles / totalFiles) * 100).toFixed(2));

  const estimatedSize =
    totalFiles < 50
      ? "Small"
      : totalFiles < 500
      ? "Medium"
      : "Large";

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
  };
}