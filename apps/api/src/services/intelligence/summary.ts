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

  if (repository.docker) {
    parts.push("Docker support is available");
  }

  if (repository.ci) {
    parts.push(
      `${repository.ci} CI is configured`
    );
  }

  return parts.join(", ") + ".";
}