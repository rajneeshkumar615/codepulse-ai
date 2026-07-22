import { prisma } from "../../utils/prisma";

const cache = new Map<string, string>();

export async function getRepositoryContext(projectId: string) {
    if (cache.has(projectId)) {
        return cache.get(projectId)!;
    }

    const analysis = await prisma.analysis.findFirst({
        where: {
            projectId,
        },
        orderBy: {
            createdAt: "desc",
        },
        include: {
            project: true,
        },
    });

    if (!analysis) {
        throw new Error("Repository analysis not found.");
    }

    const report: any = analysis.aiReport;

    const context = `
Executive Summary
${JSON.stringify(report.executiveSummary)}

Repository Summary
${JSON.stringify(report.summary)}

Architecture
${JSON.stringify(report.architecture)}

Metrics
${JSON.stringify(report.metrics)}

Repository Facts
${JSON.stringify(report.repositoryFacts)}

Repository Tree
${JSON.stringify(analysis.repositoryTree)}

Important Files
${JSON.stringify(analysis.importantFiles)}

Repository Files
${JSON.stringify(analysis.repositoryFiles)}
`;

    cache.set(projectId, context);

    return context;
}

export function clearRepositoryContext(projectId: string) {
    cache.delete(projectId);
}