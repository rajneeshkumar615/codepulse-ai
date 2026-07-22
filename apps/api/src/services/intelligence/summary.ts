export interface SummaryInput {
  repository: {
    framework: string | null;
    language: string | null;
    database: string | null;
    auth: string | null;
    docker: boolean;
    ci: string | null;
  };

  architecture?: {
    architecture: string | null;
    frameworkPattern: string | null;

    projectType?: string | null;
    apiStyle?: string | null;
    patterns?: string[];
  };

  metrics?: {
    maintainability: number;
    architecture: number;
    security: number;
    performance: number;
    documentation: number;
    testing: number;
    repositoryHealth: number;
  };
}

export function generateIntelligenceSummary(
  input: SummaryInput
): string {
  const parts: string[] = [];

  const { repository, architecture } = input;

  if (repository.framework) {
    parts.push(
      `This repository is a ${repository.framework} application`
    );
  }

  if (repository.language) {
    parts.push(`using ${repository.language}`);
  }

  if (repository.database) {
    parts.push(`with ${repository.database}`);
  }

  if (repository.auth) {
    parts.push(
      `${repository.auth} authentication is configured`
    );
  }

  if (architecture?.architecture) {
    parts.push(
      `organized with ${architecture.architecture} architecture`
    );
  }

  if (architecture?.frameworkPattern) {
    parts.push(
      `using ${architecture.frameworkPattern}`
    );
  }

  if (architecture?.apiStyle) {
    parts.push(
      `${architecture.apiStyle} API architecture detected`
    );
  }

  if (architecture?.projectType) {
    parts.push(
      `${architecture.projectType} project structure`
    );
  }

  if (
    architecture?.patterns &&
    architecture.patterns.length
  ) {
    parts.push(
      `Detected patterns: ${architecture.patterns.join(", ")}`
    );
  }

  if (repository.docker) {
    parts.push("Docker support is available");
  }

  if (repository.ci) {
    parts.push(
      `${repository.ci} CI is configured`
    );
  }

  if (input.metrics) {
    parts.push(
      `Repository health score is ${input.metrics.repositoryHealth}/100`
    );
  }

  if (input.metrics) {
    const m = input.metrics;

    parts.push(
      `Engineering quality: Maintainability ${m.maintainability}/100, Security ${m.security}/100, Performance ${m.performance}/100`
    );
  }

  return parts.filter(Boolean).join(". ") + ".";
}