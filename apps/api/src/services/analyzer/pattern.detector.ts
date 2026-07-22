export interface ArchitecturePattern {
  name: string;
  confidence: number;
  reason: string;
}

export function detectArchitecturePatterns(
  files: string[]
): ArchitecturePattern[] {
  const patterns: ArchitecturePattern[] = [];

  const hasApp = files.some((f) => f.includes("/app/"));
  const hasPages = files.some((f) => f.includes("/pages/"));
  const hasComponents = files.some((f) =>
    f.includes("/components/")
  );
  const hasControllers = files.some((f) =>
    f.includes("/controllers/")
  );
  const hasServices = files.some((f) =>
    f.includes("/services/")
  );
  const hasRoutes = files.some((f) =>
    f.includes("/routes/")
  );
  const hasPackages = files.some((f) =>
    f.includes("/packages/")
  );

  if (hasControllers && hasServices && hasRoutes) {
    patterns.push({
      name: "MVC",
      confidence: 90,
      reason:
        "Controllers, routes and services were detected.",
    });
  }

  if (hasComponents && hasApp) {
    patterns.push({
      name: "Next.js App Router",
      confidence: 95,
      reason:
        "App directory with reusable components detected.",
    });
  }

  if (hasPackages) {
    patterns.push({
      name: "Monorepo",
      confidence: 100,
      reason:
        "Packages directory detected.",
    });
  }

  if (
    hasComponents &&
    hasServices &&
    !hasControllers
  ) {
    patterns.push({
      name: "Feature-Based",
      confidence: 75,
      reason:
        "Project appears organized by features instead of MVC.",
    });
  }

  return patterns;
}