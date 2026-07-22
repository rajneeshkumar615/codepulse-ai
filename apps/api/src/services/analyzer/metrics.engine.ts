import fs from "fs";
import path from "path";

export interface RepositoryMetrics {
  totalFiles: number;
  sourceFiles: number;
  totalLines: number;

  languageDistribution: Record<string, number>;

  largestFiles: {
    file: string;
    lines: number;
  }[];

  documentationFiles: number;
  configFiles: number;
  testFiles: number;

  averageLinesPerFile: number;
}

const SOURCE_EXTENSIONS = [
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".java",
  ".py",
  ".go",
  ".cs",
  ".cpp",
  ".c",
];

const CONFIG_FILES = [
  "package.json",
  "tsconfig.json",
  "vite.config.ts",
  "vite.config.js",
  "next.config.ts",
  "next.config.js",
  "eslint.config.js",
  ".eslintrc",
  ".prettierrc",
  "tailwind.config.ts",
  "tailwind.config.js",
];

export function calculateRepositoryMetrics(
  repositoryRoot: string,
  files: string[]
): RepositoryMetrics {

  let totalLines = 0;

  let sourceFiles = 0;

  let documentationFiles = 0;

  let configFiles = 0;

  let testFiles = 0;

  const languageDistribution: Record<string, number> = {};

  const largestFiles: {
    file: string;
    lines: number;
  }[] = [];

  for (const file of files) {

    const ext = path.extname(file);

    const name = path.basename(file);

    try {

      const content = fs.readFileSync(file, "utf8");

      const lines = content.split("\n").length;

      totalLines += lines;

      if (SOURCE_EXTENSIONS.includes(ext)) {
        sourceFiles++;
      }

      if (name === "README.md" || ext === ".md") {
        documentationFiles++;
      }

      if (CONFIG_FILES.includes(name)) {
        configFiles++;
      }

      if (
        file.includes(".test.") ||
        file.includes(".spec.") ||
        file.includes("__tests__")
      ) {
        testFiles++;
      }

      languageDistribution[ext] =
        (languageDistribution[ext] ?? 0) + 1;

      largestFiles.push({
        file: path.relative(repositoryRoot, file),
        lines,
      });

    } catch {
      continue;
    }
  }

  largestFiles.sort((a, b) => b.lines - a.lines);

  return {

    totalFiles: files.length,

    sourceFiles,

    totalLines,

    languageDistribution,

    largestFiles: largestFiles.slice(0, 10),

    documentationFiles,

    configFiles,

    testFiles,

    averageLinesPerFile:
      files.length === 0
        ? 0
        : Math.round(totalLines / files.length),
  };
}