import { prisma } from "../utils/prisma";
import { getRepository, getRepositoryTree } from "./github.service";
import { parseGithubUrl } from "../utils/github";
import { analyzeRepositoryTree } from "./github/repo.analyzer";
import { buildAIContext } from "./github/context.builder";
import { analyzeRepositoryWithAI } from "./ai/analyze.repository";
import {
  saveAnalysis,
  getLatestAnalysis,
} from "./analysis/analysis.service";
import { clearRepositoryContext } from "./chat/chat.context.service";
import { Prisma } from "@prisma/client";

export async function createProject(
  userId: string,
  data: {
    name: string;
    description?: string;
    githubUrl?: string;
  }
) {
  return await prisma.project.create({
    data: {
      name: data.name,
      description: data.description,
      githubUrl: data.githubUrl,
      userId,
    },
  });
}

export async function getUserProjects(userId: string) {
  return await prisma.project.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function updateProject(
  projectId: string,
  userId: string,
  data: {
    name?: string;
    description?: string;
    githubUrl?: string;
  }
) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) throw new Error("Project not found");

  return await prisma.project.update({
    where: { id: projectId },
    data,
  });
}

export async function deleteProject(
  projectId: string,
  userId: string
) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) throw new Error("Project not found");

  await prisma.project.delete({
    where: { id: projectId },
  });

  return {
    message: "Project deleted successfully",
  };
}

/**
 * 🚀 FIXED SYNC PIPELINE (IMPORTANT)
 * Now fully AI-ready
 */
export async function syncGithubRepository(projectId: string) {
  console.log("SYNC PROJECT ID:", projectId);

  const allProjects = await prisma.project.findMany();

  console.log("ALL PROJECTS FROM SYNC DB:", allProjects);

  const project = await prisma.project.findUnique({
    where: { id: projectId },
  });

  if (!project) throw new Error("Project not found");
  if (!project.githubUrl) throw new Error("GitHub URL not found");

  const { owner, repo } = parseGithubUrl(project.githubUrl);

  console.log("GitHub URL:", project.githubUrl);
  console.log("Owner:", owner);
  console.log("Repo:", repo);

  // 1️⃣ Fetch GitHub metadata
  const repository = await getRepository(owner, repo);

  // 2️⃣ Update project with metadata
  const updatedProject = await prisma.project.update({
    where: {
      id: projectId,
    },
    data: {
      githubOwner: repository.owner,
      githubRepo: repository.repo,
      defaultBranch: repository.defaultBranch,
      stars: repository.stars,
      forks: repository.forks,
      language: repository.language,
      description: repository.description,
      topics: repository.topics,
      visibility: repository.visibility,
      isPrivate: repository.isPrivate,
      openIssues: repository.openIssues,
    },
  });

  // 3️⃣ Pre-build AI context (important for chat later)
  await buildAIContext(
    repository.owner,
    repository.repo,
    repository.defaultBranch
  );

  return updatedProject;
}

/**
 * 📊 TREE + AI ANALYSIS PIPELINE
 */
export async function getProjectRepositoryTree(
  projectId: string,
  userId: string
) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) throw new Error("Project not found");

  if (
    !project.githubOwner ||
    !project.githubRepo ||
    !project.defaultBranch
  ) {
    throw new Error("Repository not synced");
  }

  // 1️⃣ Fetch full repo tree
  const repoData = await getRepositoryTree(
    project.githubOwner,
    project.githubRepo,
    project.defaultBranch
  );

  const tree = repoData.tree;
  const stats = repoData.stats;

  const filePaths = tree
    .filter((item: any) => item.type === "blob")
    .map((item: any) => item.path);

  // 2️⃣ Run deterministic repository analysis
  const analysis = analyzeRepositoryTree(filePaths);

  // 3️⃣ Build AI Context
  const context: any = await buildAIContext(
    project.githubOwner,
    project.githubRepo,
    project.defaultBranch,
    tree
  );

  // Inject deterministic analysis into AI context
  context.deterministicAnalysis = analysis;
  context.metrics = analysis.metrics;
  context.architecture = analysis.architecture;
  context.engineeringScore = analysis.score;
  context.tree = tree;

  // Repository metadata for AI
  context.repository = {
    ...context.repository,
    framework: analysis.repository.framework,
    language: analysis.repository.language,
    packageManager: analysis.repository.packageManager,
    styling: analysis.repository.styling,
    deployment: analysis.repository.deployment,
    testing: analysis.repository.testing,
    linting: analysis.repository.linting,
  };

  // Repository statistics
  context.repositoryStats = {
    totalFiles: stats.totalFiles,
    totalDirectories: stats.totalFolders,
  };

  // Analysis metadata
  context.analysisMetadata = {
    generatedAt: new Date().toISOString(),
  };

  // Important file names
  context.importantFiles = Object.keys(context.files);

  // 4️⃣ Generate AI Report
  const aiAnalysis = await analyzeRepositoryWithAI(context);

  // 5️⃣ Merge deterministic + AI analysis
  const finalReport = {
    // Core
    score:
      analysis.score ??
      aiAnalysis.score ??
      analysis.ai?.score ??
      0,

    complexity:
      aiAnalysis.complexity ??
      analysis.complexity,

    summary:
      aiAnalysis.summary ??
      analysis.summary,

    // Repository
    repository: analysis.repository,

    architecture:
      aiAnalysis.architecture ??
      analysis.architecture,

    metrics:
      aiAnalysis.metrics ??
      analysis.metrics,

    // AI
    ai: {
      ...analysis.ai,

      score: analysis.score,

      summary:
        aiAnalysis.summary ??
        analysis.ai?.summary,

      strengths:
        aiAnalysis.strengths ??
        analysis.ai?.strengths,

      weaknesses:
        aiAnalysis.weaknesses ??
        analysis.ai?.weaknesses,

      roadmap:
        aiAnalysis.roadmap ??
        analysis.ai?.roadmap,

      repositoryHealth:
        analysis.ai?.repositoryHealth,

      maturity:
        aiAnalysis.repositoryMaturity?.level ??
        analysis.ai?.maturity,

      technicalDebt:
        aiAnalysis.riskAnalysis?.technicalDebt ??
        analysis.ai?.technicalDebt,

      deploymentReadiness:
        aiAnalysis.productionReadiness?.grade ??
        analysis.ai?.deploymentReadiness,
    },

    // LLM outputs
    executiveSummary: aiAnalysis.executiveSummary,

    strengths: aiAnalysis.strengths ?? analysis.ai.strengths,
    weaknesses: aiAnalysis.weaknesses ?? analysis.ai.weaknesses,

    recommendations:
      aiAnalysis.recommendations ??
      analysis.ai.suggestions,

    roadmap:
      aiAnalysis.roadmap ??
      analysis.ai.roadmap,

    security: aiAnalysis.security,
    performance: aiAnalysis.performance,

    engineeringInsights: aiAnalysis.engineeringInsights,

    riskAnalysis: aiAnalysis.riskAnalysis,

    repositoryMaturity:
      aiAnalysis.repositoryMaturity ??
      analysis.ai.maturity,

    productionReadiness:
      (aiAnalysis as any).productionReadiness ??
      analysis.ai.deploymentReadiness,

    dependencyHealth: aiAnalysis.dependencyHealth,

    repositoryFacts:
      (aiAnalysis as any).repositoryFacts,

    deterministic: analysis,
  };

  console.log("About to save analysis...");

  // 6️⃣ Save analysis
  const savedAnalysis = await saveAnalysis(project.id, {
    framework: analysis.repository.framework,
    language: analysis.repository.language,
    packageManager: analysis.repository.packageManager,
    styling: analysis.repository.styling,
    testing: analysis.repository.testing,
    deployment: analysis.repository.deployment,
    linting: analysis.repository.linting,

    aiReport: JSON.parse(JSON.stringify(finalReport)),

    repositoryTree: tree,
    importantFiles: context.importantFiles,
    repositoryFiles: context.files,
  });

  console.log(
    "Analysis saved successfully:",
    savedAnalysis.id
  );

  clearRepositoryContext(project.id);

  return {
    tree,
    analysis: savedAnalysis,
    deterministicAnalysis: analysis,
    aiAnalysis,
    finalReport,
    context,
  };
}

/**
 * 📄 Get latest saved analysis for a project
 */
export async function getProjectAnalysis(
  projectId: string,
  userId: string
) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  const analyses = await getLatestAnalysis(projectId);

  if (!analyses.current) {
    throw new Error("Analysis not found");
  }

  return {
    project,
    current: analyses.current,
    previous: analyses.previous,
  };
}

/**
 * 🔄 Re-run repository analysis
 */
export async function analyzeProject(
  projectId: string,
  userId: string
) {
  return await getProjectRepositoryTree(
    projectId,
    userId
  );
}

/**
 * 📚 Get analysis history for a project
 */
export async function getProjectAnalysisHistory(
  projectId: string,
  userId: string
) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      userId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  return prisma.analysis.findMany({
    where: {
      projectId,
    },
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      createdAt: true,
      aiReport: true,
    },
  });
}