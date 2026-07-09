export interface ArchitectureInfo {
  monorepo: boolean;
  architecture: string | null;
  frameworkPattern: string | null;
  backend: string | null;
  frontend: string | null;
}

export function analyzeArchitecture(
  files: string[]
): ArchitectureInfo {
  const has = (pattern: string) =>
    files.some((file) =>
      file.toLowerCase().includes(pattern.toLowerCase())
    );

  const hasFolder = (folder: string) =>
    files.some((file) =>
      file.toLowerCase().includes(`/${folder}/`)
    );

  const monorepo =
    has("turbo.json") ||
    has("pnpm-workspace.yaml") ||
    has("nx.json") ||
    has("lerna.json") ||
    has("workspace.yaml");

  const nextAppRouter =
    has("app/layout.") ||
    has("app/page.") ||
    has("src/app/");

  const nextPagesRouter =
    has("pages/_app.") ||
    has("pages/index.") ||
    has("pages/api/");

  const nest =
    has("nest-cli.json") ||
    has("@nestjs");

  const express =
    has("express") ||
    has("app.ts") ||
    has("server.ts");

  const mvc =
    hasFolder("controllers") &&
    hasFolder("models") &&
    hasFolder("routes");

  const layered =
    hasFolder("controllers") &&
    hasFolder("services") &&
    hasFolder("repositories");

  const featureBased =
    hasFolder("features") ||
    hasFolder("modules");

  const cleanArchitecture =
    hasFolder("domain") &&
    hasFolder("application") &&
    hasFolder("infrastructure");

  const hexagonal =
    hasFolder("ports") &&
    hasFolder("adapters");

  const microservices =
    hasFolder("services") &&
    (monorepo || has("docker-compose"));

  const backend =
    nest
      ? "NestJS"
      : express
      ? "Express"
      : microservices
      ? "Microservices"
      : null;

  const frontend =
    nextAppRouter || nextPagesRouter
      ? "Next.js"
      : has("react")
      ? "React"
      : null;

  const frameworkPattern =
    nextAppRouter
      ? "Next.js App Router"
      : nextPagesRouter
      ? "Next.js Pages Router"
      : null;

  let architecture: string | null = null;

  if (monorepo) architecture = "Monorepo";
  else if (cleanArchitecture) architecture = "Clean Architecture";
  else if (hexagonal) architecture = "Hexagonal Architecture";
  else if (featureBased) architecture = "Feature-Based";
  else if (mvc) architecture = "MVC";
  else if (layered) architecture = "Layered";
  else if (microservices) architecture = "Microservices";

  return {
    monorepo,
    architecture,
    frameworkPattern,
    backend,
    frontend,
  };
}