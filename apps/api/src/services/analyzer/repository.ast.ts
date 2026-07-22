import ts from "typescript";
import fs from "fs";

export interface ASTAnalysis {
  reactComponents: number;
  expressRoutes: number;
  apiHandlers: number;
  asyncFunctions: number;
  customHooks: number;
  prismaUsage: number;
  envUsage: number;
}

export function analyzeTypescriptFiles(
  files: string[]
): ASTAnalysis {

  const result: ASTAnalysis = {
    reactComponents: 0,
    expressRoutes: 0,
    apiHandlers: 0,
    asyncFunctions: 0,
    customHooks: 0,
    prismaUsage: 0,
    envUsage: 0,
  };

  for (const file of files) {

    if (
      !file.endsWith(".ts") &&
      !file.endsWith(".tsx")
    ) {
      continue;
    }

    let source = "";

    try {
      source = fs.readFileSync(file, "utf8");
    } catch {
      continue;
    }

    const sourceFile =
      ts.createSourceFile(
        file,
        source,
        ts.ScriptTarget.Latest,
        true
      );

    function visit(node: ts.Node) {

      // async function
      if (
        ts.isFunctionDeclaration(node) &&
        node.modifiers?.some(
          (m) => m.kind === ts.SyntaxKind.AsyncKeyword
        )
      ) {
        result.asyncFunctions++;
      }

      // React component
      if (
        ts.isFunctionDeclaration(node) &&
        node.name &&
        /^[A-Z]/.test(node.name.text)
      ) {
        result.reactComponents++;
      }

      // Custom hook
      if (
        ts.isFunctionDeclaration(node) &&
        node.name?.text.startsWith("use")
      ) {
        result.customHooks++;
      }

      // Environment variables
      if (
        node.getText(sourceFile).includes("process.env")
      ) {
        result.envUsage++;
      }

      // Prisma
      if (
        node.getText(sourceFile).includes("PrismaClient")
      ) {
        result.prismaUsage++;
      }

      // Express Route
      if (
        node.getText(sourceFile).match(
          /\.(get|post|put|delete|patch)\(/
        )
      ) {
        result.expressRoutes++;
      }

      ts.forEachChild(node, visit);
    }

    visit(sourceFile);
  }

  return result;
}