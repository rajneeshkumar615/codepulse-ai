export interface PackageAnalysis {
  name?: string;
  version?: string;
  packageManager?: string;
  scripts?: Record<string, string>;
  dependencies?: string[];
  devDependencies?: string[];
}

export function analyzePackageJson(
  content: string
): PackageAnalysis {
  try {
    const pkg = JSON.parse(content);

    return {
      name: pkg.name,
      version: pkg.version,
      packageManager: pkg.packageManager,
      scripts: pkg.scripts ?? {},
      dependencies: Object.keys(pkg.dependencies ?? {}),
      devDependencies: Object.keys(pkg.devDependencies ?? {}),
    };
  } catch {
    return {};
  }
}