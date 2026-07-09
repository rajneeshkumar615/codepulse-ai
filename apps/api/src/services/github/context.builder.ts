import { getFileContent } from "./file.reader";
import { IMPORTANT_FILES } from "./important.files";
import { analyzePackageJson } from "./package.analyzer";
import { buildRepositoryIntelligence } from "./intelligence/repository.intelligence";

export interface AIContext {
  files: Record<string, string>;
  package?: any;
  intelligence?: any;
}

export async function buildAIContext(
  owner: string,
  repo: string,
  branch: string
): Promise<AIContext> {
  const files: Record<string, string> = {};

  for (const file of IMPORTANT_FILES) {
    const content = await getFileContent(
      owner,
      repo,
      file,
      branch
    );

    if (content) {
      files[file] = content;
    }
  }

  const context: AIContext = {
    files,
  };

  if (files["package.json"]) {
  const pkg = analyzePackageJson(files["package.json"]);

  context.package = pkg;

  context.intelligence = buildRepositoryIntelligence(pkg);
}

  return context;
}