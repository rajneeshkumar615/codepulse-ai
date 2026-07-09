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

  // 1️⃣ Fetch GitHub metadata
  const repository = await getRepository(owner, repo);

  // 2️⃣ Update project with metadata
  const updatedProject = await prisma.project.update({

  where: {
    id: projectId,
  },


  data: {

    // GitHub identity
    githubOwner: repository.owner,
    githubRepo: repository.repo,


    // Git information
    defaultBranch:
      repository.defaultBranch,


    // Repository statistics
    stars:
      repository.stars,

    forks:
      repository.forks,


    language:
      repository.language,


    // New metadata
    description:
      repository.description,


    topics:
      repository.topics,


    visibility:
      repository.visibility,


    isPrivate:
      repository.isPrivate,


    openIssues:
      repository.openIssues,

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
  const tree = await getRepositoryTree(
    project.githubOwner,
    project.githubRepo,
    project.defaultBranch
  );

  const filePaths = tree
    .filter((item: any) => item.type === "blob")
    .map((item: any) => item.path);

  // 2️⃣ Static analysis
  const analysis = analyzeRepositoryTree(filePaths);

  const context = await buildAIContext(
    project.githubOwner,
    project.githubRepo,
    project.defaultBranch
  );

  // Real Gemini Analysis
  const aiAnalysis = await analyzeRepositoryWithAI(context);

  const savedAnalysis = await saveAnalysis(project.id, {
    framework: analysis.framework,
    language: analysis.language,
    packageManager: analysis.packageManager,
    styling: analysis.styling,
    testing: analysis.testing,
    deployment: analysis.deployment,
    linting: analysis.linting,
    aiReport: aiAnalysis as unknown as Prisma.InputJsonValue,
  });

  return {
    analysis: savedAnalysis,
    aiAnalysis,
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

  const analysis = await getLatestAnalysis(projectId);

  if (!analysis) {
    throw new Error("Analysis not found");
  }

  return {
    project,
    analysis,
  };
}