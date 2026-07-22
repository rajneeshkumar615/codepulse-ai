import { prisma } from "../utils/prisma";

export async function getLatestAnalysis(projectId: string) {
  const analysis = await prisma.analysis.findFirst({
    where: {
      projectId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  if (!analysis) {
    throw new Error("Analysis not found");
  }

  return analysis;
}

export async function exportAnalysisJson(projectId: string) {
  const analysis = await getLatestAnalysis(projectId);

  return analysis.aiReport;
}

export async function exportAnalysisMarkdown(projectId: string) {
  const analysis = await getLatestAnalysis(projectId);

  const report: any = analysis.aiReport;

  return `
# Repository Analysis Report

## Score
${report.score}

## Summary
${report.summary}

## Architecture
${report.architecture}

## Complexity
${report.complexity}

## Strengths
${(report.strengths || [])
  .map((x: string) => `- ${x}`)
  .join("\n")}

## Weaknesses
${(report.weaknesses || [])
  .map((x: string) => `- ${x}`)
  .join("\n")}

## Security
${(report.security || [])
  .map((x: string) => `- ${x}`)
  .join("\n")}

## Performance
${(report.performance || [])
  .map((x: string) => `- ${x}`)
  .join("\n")}

## Recommendations
${(report.recommendations || [])
  .map((x: string) => `- ${x}`)
  .join("\n")}
`;
}