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

export function analyzeRepository(
  files: string[]
): RepositoryInfo {
  const has = (name: string) =>
    files.some((file) =>
      file.toLowerCase().includes(name.toLowerCase())
    );

  const packageFiles = files.join(" ").toLowerCase();

  return {
    framework:
      has("next.config") || has("next")
        ? "Next.js"
        : has("nest-cli") || has("@nestjs")
        ? "NestJS"
        : has("vite.config") || has("react")
        ? "React"
        : has("angular.json")
        ? "Angular"
        : has("vue.config") || has("nuxt")
        ? "Vue"
        : has("fastapi")
        ? "FastAPI"
        : has("manage.py")
        ? "Django"
        : has("express")
        ? "Express"
        : has("package.json")
        ? "Node.js"
        : null,

    language: has("tsconfig.json")
      ? "TypeScript"
      : has(".py")
      ? "Python"
      : "JavaScript",

    packageManager:
      has("pnpm-lock.yaml")
        ? "pnpm"
        : has("yarn.lock")
        ? "yarn"
        : has("package-lock.json")
        ? "npm"
        : null,

    docker:
      has("dockerfile") ||
      has("docker-compose"),

    prisma:
      has("schema.prisma"),

    testing:
      has("jest")
        ? "Jest"
        : has("vitest")
        ? "Vitest"
        : has("pytest")
        ? "PyTest"
        : null,

    ci:
      has(".github/workflows")
        ? "GitHub Actions"
        : has(".gitlab-ci")
        ? "GitLab CI"
        : null,

    database:
      has("schema.prisma")
        ? "Prisma"
        : has("postgres")
        ? "PostgreSQL"
        : has("mysql")
        ? "MySQL"
        : has("mongodb") || has("mongoose")
        ? "MongoDB"
        : has("redis")
        ? "Redis"
        : null,

    auth:
      packageFiles.includes("next-auth") ||
      has("nextauth")
        ? "NextAuth"
        : has("clerk")
        ? "Clerk"
        : has("supabase")
        ? "Supabase Auth"
        : has("firebase")
        ? "Firebase Auth"
        : has("jwt") || has("jsonwebtoken")
        ? "JWT"
        : null,
            styling:
      packageFiles.includes("tailwind")
        ? "Tailwind CSS"
        : packageFiles.includes("bootstrap")
        ? "Bootstrap"
        : packageFiles.includes("@mui")
        ? "Material UI"
        : packageFiles.includes("styled-components")
        ? "Styled Components"
        : null,

    deployment:
      has("vercel.json")
        ? "Vercel"
        : has("netlify.toml")
        ? "Netlify"
        : has("dockerfile")
        ? "Docker"
        : null,

    linting:
      has(".eslintrc") ||
      packageFiles.includes("eslint")
        ? "ESLint"
        : packageFiles.includes("@biomejs")
        ? "Biome"
        : null,
  };
  
}