import { getFileContent } from "./file.reader";
import { IMPORTANT_FILES } from "./important.files";
import { analyzePackageJson } from "./package.analyzer";
import { buildRepositoryIntelligence } from "./intelligence/repository.intelligence";

export interface AIContext {
  files: Record<string, string>;

  package?: any;

  intelligence?: any;

  repository?: {
    owner: string;
    repo: string;
    branch: string;
    importantFileCount: number;
    totalLoadedCharacters: number;
  };

  engineering?: {
    totalImportantFiles: number;
    packageDetected: boolean;
    hasReadme: boolean;
    hasDocker: boolean;
    hasCI: boolean;
    hasEnvExample: boolean;
    hasTsConfig: boolean;
    hasESLint: boolean;
    hasPrettier: boolean;
    hasTailwind: boolean;

    hasPrisma: boolean;
    hasNext: boolean;
    hasTurbo: boolean;
    hasWorkspace: boolean;
    hasVercel: boolean;
    hasRailway: boolean;
    hasRender: boolean;

    totalCharacters: number;
    totalLoadedFiles: number;
  };

  signals?: {
    hasMonorepo: boolean;
    productionReady: boolean;
    modernStack: boolean;
    typed: boolean;
  };

  // Optional: only present when a repo tree was supplied
  tree?: any[];
}

export async function buildAIContext(
  owner: string,
  repo: string,
  branch: string,
  tree?: any[]
): Promise<AIContext> {

  const files: Record<string, string> = {};

  // If a tree was passed, build a fast lookup Set of paths that actually
  // exist in the repo, so we skip getFileContent calls for files we know
  // aren't there (saves API calls / time on the sync path where tree is
  // not available, this optimization is simply skipped).
  let existingPaths: Set<string> | null = null;

  if (tree && tree.length > 0) {
    existingPaths = new Set(
      tree
        .filter((item: any) => item.type === "blob")
        .map((item: any) => item.path)
    );
  }

  for (const file of IMPORTANT_FILES) {

    if (
      file.includes(".png") ||
      file.includes(".jpg") ||
      file.includes(".svg") ||
      file.includes(".ico")
    ) {
      continue;
    }

    // Skip the network call entirely if we know from the tree that
    // this file doesn't exist in the repo.
    if (existingPaths && !existingPaths.has(file)) {
      continue;
    }

    const content = await getFileContent(
      owner,
      repo,
      file,
      branch
    );

    if (content) {
      files[file] =
        content.length > 12000
          ? content.slice(0, 12000)
          : content;
    }
  }

  const totalLoadedCharacters = Object.values(files).reduce(
    (a, b) => a + b.length,
    0
  );

  const context: AIContext = {
    files,

    repository: {
      owner,
      repo,
      branch,

      importantFileCount: Object.keys(files).length,

      totalLoadedCharacters,
    },

    engineering: {
      totalImportantFiles: Object.keys(files).length,

      packageDetected: !!files["package.json"],

      hasReadme: !!files["README.md"],

      hasDocker:
        !!files["Dockerfile"] ||
        !!files["docker-compose.yml"],

      hasCI: Object.keys(files).some((f) =>
        f.includes(".github/workflows")
      ),

      hasEnvExample: !!files[".env.example"],

      hasTsConfig:
        !!files["tsconfig.json"] ||
        !!files["tsconfig.base.json"],

      hasESLint:
        !!files["eslint.config.js"] ||
        !!files[".eslintrc"] ||
        !!files[".eslintrc.js"],

      hasPrettier: !!files[".prettierrc"],

      hasTailwind:
        !!files["tailwind.config.ts"] ||
        !!files["tailwind.config.js"],

      hasPrisma:
        !!files["prisma/schema.prisma"] ||
        !!files["schema.prisma"],

      hasNext:
        !!files["next.config.js"] ||
        !!files["next.config.ts"] ||
        !!files["next.config.mjs"],

      hasTurbo: !!files["turbo.json"],

      hasWorkspace: !!files["pnpm-workspace.yaml"],

      hasVercel: !!files["vercel.json"],

      hasRailway: !!files["railway.json"],

      hasRender: !!files["render.yaml"],

      totalCharacters: totalLoadedCharacters,

      totalLoadedFiles: Object.keys(files).length,
    },
  };

  if (files["package.json"]) {

    const pkg = analyzePackageJson(files["package.json"]);

    context.package = {
      ...pkg,

      dependencyCount: Object.keys(pkg.dependencies ?? {}).length,

      devDependencyCount: Object.keys(pkg.devDependencies ?? {})
        .length,
    };

    context.intelligence =
      buildRepositoryIntelligence(pkg);
  }

  context.signals = {
    hasMonorepo:
      context.engineering!.hasTurbo ||
      context.engineering!.hasWorkspace,

    productionReady:
      context.engineering!.hasDocker &&
      context.engineering!.hasCI,

    modernStack:
      context.engineering!.hasNext &&
      context.engineering!.hasTailwind,

    typed: context.engineering!.hasTsConfig,
  };

  if (tree) {
    context.tree = tree;
  }

  return context;
}