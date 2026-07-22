export interface ArchitectureInfo {
  monorepo: boolean;

  architecture: string | null;

  frameworkPattern: string | null;

  backend: string | null;

  frontend: string | null;

  projectType: string | null;

  apiStyle: string | null;

  patterns: string[];

  evidence: string[];
}

export function analyzeArchitecture(
  files: string[]
): ArchitectureInfo {
  const normalized = files.map((f) => f.toLowerCase());

  const has = (...patterns: string[]) =>
    patterns.some((pattern) =>
      normalized.some((file) =>
        file.includes(pattern.toLowerCase())
      )
    );

  const hasFolder = (...folders: string[]) =>
    folders.some((folder) =>
      normalized.some((file) =>
        file.includes(`/${folder.toLowerCase()}/`)
      )
    );

  const evidence: string[] = [];

  const addEvidence = (...items: string[]) => {
    for (const item of items) {
      if (!evidence.includes(item)) {
        evidence.push(item);
      }
    }
  };

  // -------------------------
  // Workspace Detection
  // -------------------------

  const monorepo =
    has(
      "turbo.json",
      "pnpm-workspace.yaml",
      "nx.json",
      "lerna.json"
    ) ||
    (hasFolder("apps") && hasFolder("packages"));

  if (monorepo) {
    addEvidence(
      "turbo.json",
      "pnpm-workspace.yaml",
      "apps/",
      "packages/"
    );
  }

  // -------------------------
  // Frontend Detection
  // -------------------------

  const nextAppRouter =
    has("app/layout", "app/page") ||
    hasFolder("src/app");

  const nextPagesRouter =
    has("pages/_app", "pages/index") ||
    hasFolder("pages/api");

  if (nextAppRouter || nextPagesRouter) {
    addEvidence(
      "app/layout",
      "app/page",
      "pages/_app",
      "pages/index"
    );
  }

  const react =
    has("react") ||
    has("vite.config");

  const angular =
    has("angular.json");

  const vue =
    has("vue.config", "nuxt");

  // -------------------------
  // Backend Detection
  // -------------------------

  const nest =
    has("nest-cli.json", "@nestjs");

  if (nest) {
    addEvidence("nest-cli.json", "@nestjs");
  }

  const express =
    has(
      "express",
      "express-session",
      "express-validator"
    ) ||
    has(
      "server.ts",
      "server.js",
      "app.ts",
      "app.js",
      "index.js",
      "index.ts"
    ) ||
    hasFolder(
      "controllers",
      "routes",
      "middleware"
    );

  if (express) {
    addEvidence("express", "server.ts", "app.ts");
  }

  const fastify =
    has("fastify");

  const fastapi =
    has("fastapi");

  const django =
    has("manage.py");

  // -------------------------
  // Architecture Detection
  // -------------------------

  const cleanArchitecture =
    hasFolder(
      "domain",
      "application",
      "infrastructure"
    );

  const hexagonal =
    hasFolder("ports") &&
    hasFolder("adapters");

  const layered =
    hasFolder("controllers") &&
    hasFolder("services");

  if (layered) {
    addEvidence("controllers/", "services/");
  }

  const mvc =
    hasFolder("controllers") &&
    hasFolder("models") &&
    hasFolder("routes");

  if (mvc) {
    addEvidence("controllers/", "models/", "routes/");
  }

  const featureBased =
    hasFolder("features") ||
    hasFolder("modules");

  if (featureBased) {
    addEvidence("features/", "modules/");
  }

  const microservices =
    monorepo &&
    hasFolder("services");

  const apiFirst =
    hasFolder("api") &&
    hasFolder("routes");

  // -------------------------
  // Domain-Driven Design
  // -------------------------

  const ddd =
    hasFolder("domain") &&
    (hasFolder("aggregates") ||
      hasFolder("entities") ||
      hasFolder("valueobjects") ||
      hasFolder("value-objects"));

  if (ddd) {
    addEvidence("domain/", "aggregates/", "entities/");
  }

  // -------------------------
  // Repository Pattern
  // -------------------------

  const repositoryPattern =
    hasFolder("repositories") ||
    has("repository.ts", "repository.js", ".repository.ts");

  if (repositoryPattern) {
    addEvidence("repositories/", "repository.ts");
  }

  // -------------------------
  // Event-Driven Architecture
  // -------------------------

  const eventDriven =
    has(
      "kafka",
      "rabbitmq",
      "eventbus",
      "event-bus",
      "amqplib",
      "sqs",
      "sns"
    ) ||
    hasFolder("events") ||
    has(".event.ts", ".event.js");

  if (eventDriven) {
    addEvidence("events/", "kafka", "rabbitmq", "eventbus");
  }

  // -------------------------
  // Microservice (standalone signal)
  // -------------------------

  const microserviceStandalone =
    has("docker-compose") &&
    (hasFolder("services") || has("microservice"));

  if (microserviceStandalone) {
    addEvidence("docker-compose", "services/", "microservice");
  }

  // -------------------------
  // CQRS
  // -------------------------

  const cqrs =
    (hasFolder("commands") && hasFolder("queries")) ||
    has("cqrs", ".command.ts", ".query.ts");

  if (cqrs) {
    addEvidence("commands/", "queries/", "cqrs");
  }

  // -------------------------
  // Backend
  // -------------------------

  let backend: string | null = null;

  if (nest)
    backend = "NestJS";
  else if (express)
    backend = "Express";
  else if (fastify)
    backend = "Fastify";
  else if (fastapi)
    backend = "FastAPI";
  else if (django)
    backend = "Django";

  // -------------------------
  // Frontend
  // -------------------------

  let frontend: string | null = null;

  if (nextAppRouter || nextPagesRouter)
    frontend = "Next.js";
  else if (react)
    frontend = "React";
  else if (angular)
    frontend = "Angular";
  else if (vue)
    frontend = "Vue";

  // -------------------------
  // Framework Pattern
  // -------------------------

  let frameworkPattern: string | null = null;

  if (nextAppRouter)
    frameworkPattern = "Next.js App Router";
  else if (nextPagesRouter)
    frameworkPattern = "Next.js Pages Router";

  // -------------------------
  // Overall Architecture
  // -------------------------

  let architecture: string | null = null;

  if (ddd)
    architecture = "Domain-Driven Design";
  else if (cqrs)
    architecture = "CQRS";
  else if (cleanArchitecture)
    architecture = "Clean Architecture";
  else if (hexagonal)
    architecture = "Hexagonal Architecture";
  else if (eventDriven)
    architecture = "Event-Driven";
  else if (microservices || microserviceStandalone)
    architecture = "Microservices";
  else if (monorepo)
    architecture = "Monorepo";
  else if (featureBased)
    architecture = "Feature-Based";
  else if (repositoryPattern)
    architecture = "Repository Pattern";
  else if (layered)
    architecture = "Layered";
  else if (mvc)
    architecture = "MVC";
  else if (apiFirst)
    architecture = "API-First";

  // -------------------------
  // API Style
  // -------------------------

  let apiStyle: string | null = null;

  if (has("trpc")) {
    apiStyle = "tRPC";
  }
  else if (has("graphql")) {
    apiStyle = "GraphQL";
  }
  else if (
    hasFolder("routes") ||
    hasFolder("controllers") ||
    has("express")
  ) {
    apiStyle = "REST";
  }

  // -------------------------
  // Project Type
  // -------------------------

  let projectType: string | null = null;

  if (monorepo) {
    projectType = "Monorepo";
  }
  else if (frontend && backend) {
    projectType = "Full Stack";
  }
  else if (frontend) {
    projectType = "Frontend";
  }
  else if (backend) {
    projectType = "Backend";
  }
  else {
    projectType = "Library";
  }

  // -------------------------
  // Detected Patterns
  // -------------------------

  const patterns: string[] = [];

  if (monorepo) patterns.push("Monorepo");

  if (architecture) patterns.push(architecture);

  if (frameworkPattern) patterns.push(frameworkPattern);

  if (frontend) patterns.push(frontend);

  if (backend) patterns.push(backend);

  if (apiStyle) patterns.push(apiStyle);

  if (ddd && architecture !== "Domain-Driven Design")
    patterns.push("Domain-Driven Design");

  if (repositoryPattern && architecture !== "Repository Pattern")
    patterns.push("Repository Pattern");

  if (eventDriven && architecture !== "Event-Driven")
    patterns.push("Event-Driven");

  if (
    (microservices || microserviceStandalone) &&
    architecture !== "Microservices"
  )
    patterns.push("Microservices");

  if (cqrs && architecture !== "CQRS")
    patterns.push("CQRS");

  return {
    monorepo,

    architecture,

    frameworkPattern,

    backend,

    frontend,

    projectType,

    apiStyle,

    patterns,

    evidence,
  };
}