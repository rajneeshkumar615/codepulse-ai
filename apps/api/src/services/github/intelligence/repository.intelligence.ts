import { PackageAnalysis } from "../package.analyzer";

export interface RepositoryIntelligence {
  framework?: string;
  language?: string;
  packageManager?: string;
  database?: string;
  styling?: string;
  testing?: string;
  deployment?: string;
  linting?: string;
}

export function buildRepositoryIntelligence(
  pkg: PackageAnalysis
): RepositoryIntelligence {
  const deps = [
    ...(pkg.dependencies ?? []),
    ...(pkg.devDependencies ?? []),
  ];

  return {
    framework: deps.includes("next")
      ? "Next.js"
      : deps.includes("express")
      ? "Express"
      : undefined,

    language: deps.includes("typescript")
      ? "TypeScript"
      : "JavaScript",

    packageManager:
      pkg.packageManager?.split("@")[0] ?? "npm",

    database: deps.includes("@prisma/client")
      ? "Prisma"
      : deps.includes("mongoose")
      ? "MongoDB"
      : undefined,

    styling: deps.includes("tailwindcss")
      ? "TailwindCSS"
      : deps.includes("styled-components")
      ? "Styled Components"
      : undefined,

    testing: deps.includes("jest")
      ? "Jest"
      : deps.includes("vitest")
      ? "Vitest"
      : undefined,

    deployment: deps.includes("next")
      ? "Vercel"
      : undefined,

    linting: deps.includes("eslint")
      ? "ESLint"
      : undefined,
  };
}