export interface RepositoryInfo {
  framework: string | null;
  language: string | null;
  packageManager: string | null;

  docker: boolean;
  prisma: boolean;

  testing: string | null;
  ci: string | null;

  database: string | null;
  auth: string | null;

  styling: string | null;
  deployment: string | null;
  linting: string | null;
}

export function analyzeRepository(files: string[]): RepositoryInfo {
  console.log("Repository files:", files);

  const normalized = files.map((f) => f.toLowerCase());

  const has = (...patterns: string[]) =>
    patterns.some((pattern) =>
      normalized.some((file) => file.includes(pattern.toLowerCase()))
    );

  const framework =
    has(
      "next.config",
      "next.config.js",
      "next.config.mjs",
      "next.config.ts",
      "app/layout",
      "app/page"
    )
      ? "Next.js"
      : has("nest-cli.json")
      ? "NestJS"
      : has("vite.config")
      ? "React/Vite"
      : has("angular.json")
      ? "Angular"
      : has("nuxt")
      ? "Nuxt"
      : has("vue.config")
      ? "Vue"
      : has("manage.py")
      ? "Django"
      : has("fastapi")
      ? "FastAPI"
      : has("package.json")
      ? "Node.js"
      : null;

  const language =
    has("tsconfig.json")
      ? "TypeScript"
      : has(".py")
      ? "Python"
      : has(".java")
      ? "Java"
      : has(".go")
      ? "Go"
      : has(".rs")
      ? "Rust"
      : has(".csproj")
      ? "C#"
      : "JavaScript";

  const docker = has("dockerfile", "docker-compose");

  const prisma = has("schema.prisma");

  const testing =
    has("playwright")
      ? "Playwright"
      : has("cypress")
      ? "Cypress"
      : has(
          "vitest",
          "vitest.config",
          "jest.config",
          "playwright.config",
          "cypress.config"
        )
      ? "Vitest"
      : has("jest")
      ? "Jest"
      : has("mocha")
      ? "Mocha"
      : has("ava")
      ? "AVA"
      : has("supertest")
      ? "Supertest"
      : has("pytest")
      ? "PyTest"
      : has("__tests__", "test/", "tests/")
      ? "Custom"
      : null;

  const ci =
    has(".github/workflows")
      ? "GitHub Actions"
      : has(".gitlab-ci")
      ? "GitLab CI"
      : has("azure-pipelines")
      ? "Azure Pipelines"
      : null;

  const database =
    prisma
      ? "Prisma"
      : has(
          "mongoose",
          "mongodb",
          "mongo",
          "mongodb+srv"
        )
      ? "MongoDB"
      : has(
          "postgres",
          "postgresql",
          "pg"
        )
      ? "PostgreSQL"
      : has(
          "mysql",
          "mysql2"
        )
      ? "MySQL"
      : has(
          "sqlite",
          ".db"
        )
      ? "SQLite"
      : has("redis")
      ? "Redis"
      : has("sequelize")
      ? "Sequelize"
      : has("typeorm")
      ? "TypeORM"
      : has("drizzle")
      ? "Drizzle"
      : null;

  const auth =
    has("next-auth")
      ? "NextAuth"
      : has("clerk")
      ? "Clerk"
      : has("supabase")
      ? "Supabase"
      : has("firebase")
      ? "Firebase"
      : has("jsonwebtoken", "jwt")
      ? "JWT"
      : has("passport")
      ? "Passport"
      : has("express-session")
      ? "Express Session"
      : has("oauth")
      ? "OAuth"
      : null;

  const styling =
    has("tailwind")
      ? "Tailwind CSS"
      : has("shadcn")
      ? "Shadcn UI"
      : has("@mui")
      ? "Material UI"
      : has("bootstrap")
      ? "Bootstrap"
      : has("styled-components")
      ? "Styled Components"
      : null;

  const packageManager =
    has("pnpm-lock.yaml")
      ? "pnpm"
      : has("yarn.lock")
      ? "yarn"
      : has("package-lock.json")
      ? "npm"
      : has("bun.lock", "bun.lockb")
      ? "bun"
      : has("package.json")
      ? "npm"
      : null;

  const deployment =
    has(
      "vercel.json",
      ".vercel",
      "vercel"
    )
      ? "Vercel"
      : has("railway.json", "railway.toml")
      ? "Railway"
      : has("render.yaml", "render.yml")
      ? "Render"
      : has("netlify.toml")
      ? "Netlify"
      : has("fly.toml")
      ? "Fly.io"
      : docker
      ? "Docker"
      : ci === "GitHub Actions"
      ? "GitHub Actions"
      : null;

  const linting =
    has(
      ".eslintrc",
      ".eslintrc.js",
      ".eslintrc.json",
      ".eslintrc.cjs",
      "eslint.config.js",
      "eslint.config.cjs",
      "eslint.config.mjs",
      "eslint.config.ts"
    )
      ? "ESLint"
      : has("@biomejs", "biome.json")
      ? "Biome"
      : null;

  return {
    framework,
    language,
    packageManager,
    docker,
    prisma,
    testing,
    ci,
    database,
    auth,
    styling,
    deployment,
    linting,
  };
}