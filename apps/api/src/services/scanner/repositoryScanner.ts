import fs from "fs";
import path from "path";

export interface RepositoryContext {
  framework: string | null;
  language: string | null;

  dependencies: string[];
  devDependencies: string[];
  scripts: Record<string, string>;

  folders: string[];
  files: string[];
  configFiles: string[];

  hasDocker: boolean;
  hasCI: boolean;

  readmeLength: number;

  packageManager: string | null;

  testing: string | null;
  linting: string | null;
  formatter: string | null;

  database: string |null;
  auth: string | null;
}

function readJSON(file: string) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return null;
  }
}

function walk(dir: string, list: string[] = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (
      entry.name === ".git" ||
      entry.name === "node_modules" ||
      entry.name === ".next" ||
      entry.name === "dist"
    ) {
      continue;
    }

    const full = path.join(dir, entry.name);

    list.push(full);

    if (entry.isDirectory()) {
      walk(full, list);
    }
  }

  return list;
}

export function scanRepository(repoPath: string): RepositoryContext {
  const packageJsonPath = path.join(repoPath, "package.json");

  const pkg = readJSON(packageJsonPath);

  const dependencies = Object.keys(pkg?.dependencies ?? {});
  const devDependencies = Object.keys(pkg?.devDependencies ?? {});
  const scripts = pkg?.scripts ?? {};

  const all = walk(repoPath);

  const folders = all
    .filter((f) => fs.existsSync(f) && fs.statSync(f).isDirectory())
    .map((f) => path.relative(repoPath, f));

  const files = all
    .filter((f) => fs.existsSync(f) && fs.statSync(f).isFile())
    .map((f) => path.relative(repoPath, f));

  const configFiles = files.filter((f) =>
    [
      "tsconfig.json",
      "next.config.js",
      "next.config.ts",
      "eslint.config.js",
      ".eslintrc",
      ".prettierrc",
      "prettier.config.js",
      "tailwind.config.js",
      "tailwind.config.ts",
      "vite.config.ts",
      "vite.config.js",
      "Dockerfile",
      "docker-compose.yml",
    ].some((cfg) => f.endsWith(cfg))
  );

  const framework =
    dependencies.includes("next")
      ? "Next.js"
      : dependencies.includes("react")
      ? "React"
      : dependencies.includes("express")
      ? "Express"
      : dependencies.includes("@nestjs/core")
      ? "NestJS"
      : dependencies.includes("fastify")
      ? "Fastify"
      : null;

  const language = files.some((f) => f.endsWith(".ts"))
    ? "TypeScript"
    : files.some((f) => f.endsWith(".js"))
    ? "JavaScript"
    : null;

  const packageManager = fs.existsSync(path.join(repoPath, "pnpm-lock.yaml"))
    ? "pnpm"
    : fs.existsSync(path.join(repoPath, "yarn.lock"))
    ? "yarn"
    : fs.existsSync(path.join(repoPath, "package-lock.json"))
    ? "npm"
    : null;

  const testing =
    dependencies.includes("jest") || devDependencies.includes("jest")
      ? "Jest"
      : dependencies.includes("vitest") || devDependencies.includes("vitest")
      ? "Vitest"
      : dependencies.includes("playwright") ||
        devDependencies.includes("playwright")
      ? "Playwright"
      : dependencies.includes("cypress") ||
        devDependencies.includes("cypress")
      ? "Cypress"
      : null;

  const linting =
    dependencies.includes("eslint") || devDependencies.includes("eslint")
      ? "ESLint"
      : dependencies.includes("@biomejs/biome")
      ? "Biome"
      : null;

  const formatter =
    dependencies.includes("prettier") || devDependencies.includes("prettier")
      ? "Prettier"
      : dependencies.includes("@biomejs/biome")
      ? "Biome"
      : null;

  const database =
    dependencies.includes("prisma")
      ? "Prisma"
      : dependencies.includes("mongoose")
      ? "MongoDB"
      : dependencies.includes("pg")
      ? "PostgreSQL"
      : dependencies.includes("mysql2")
      ? "MySQL"
      : null;

  const auth =
    dependencies.includes("next-auth")
      ? "NextAuth"
      : dependencies.includes("jsonwebtoken")
      ? "JWT"
      : dependencies.includes("@clerk/nextjs")
      ? "Clerk"
      : null;

  const readmePath = path.join(repoPath, "README.md");

  const readmeLength = fs.existsSync(readmePath)
    ? fs.readFileSync(readmePath, "utf8").length
    : 0;

  return {
    framework,
    language,

    dependencies,
    devDependencies,
    scripts,

    folders,
    files,
    configFiles,

    hasDocker: files.includes("Dockerfile"),

    hasCI: files.some((f) => f.includes(".github/workflows")),

    readmeLength,

    packageManager,

    testing,
    linting,
    formatter,

    database,
    auth,
  };
}