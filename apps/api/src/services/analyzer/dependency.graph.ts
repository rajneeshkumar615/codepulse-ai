import fs from "fs";
import path from "path";

export interface DependencyNode {
  id: string;
  type: "file";
}

export interface DependencyEdge {
  source: string;
  target: string;
}

export interface DependencyGraph {
  nodes: DependencyNode[];
  edges: DependencyEdge[];
}

const IMPORT_REGEX =
  /import\s+.*?\s+from\s+['"](.+)['"]|require\(['"](.+)['"]\)/g;

export function buildDependencyGraph(
  repositoryRoot: string,
  files: string[]
): DependencyGraph {
  const nodes: DependencyNode[] = [];
  const edges: DependencyEdge[] = [];

  for (const file of files) {
    const relative = path.relative(repositoryRoot, file);

    nodes.push({
      id: relative,
      type: "file",
    });

    try {
      const source = fs.readFileSync(file, "utf8");

      let match;

      while ((match = IMPORT_REGEX.exec(source))) {
        const target = match[1] || match[2];

        if (!target) continue;

        edges.push({
          source: relative,
          target,
        });
      }
    } catch {
      continue;
    }
  }

  return {
    nodes,
    edges,
  };
}