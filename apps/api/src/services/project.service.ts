import { prisma } from "../utils/prisma";
import { getRepository } from "./github.service";
import { parseGithubUrl } from "../utils/github";
import { getRepositoryTree } from "./github.service";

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

  if (!project) {
    throw new Error("Project not found");
  }

  return await prisma.project.update({
    where: {
      id: projectId,
    },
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

  if (!project) {
    throw new Error("Project not found");
  }

  await prisma.project.delete({
    where: {
      id: projectId,
    },
  });

  return {
    message: "Project deleted successfully",
  };
}

export async function syncGithubRepository(projectId: string) {
  const project = await prisma.project.findUnique({
    where: {
      id: projectId,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }

  if (!project.githubUrl) {
    throw new Error("GitHub URL not found");
  }

  const { owner, repo } = parseGithubUrl(project.githubUrl);

  const repository = await getRepository(owner, repo);

  return await prisma.project.update({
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
    },
  });

  
}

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

  if (!project) {
    throw new Error("Project not found");
  }

  if (
    !project.githubOwner ||
    !project.githubRepo ||
    !project.defaultBranch
  ) {
    throw new Error("Repository not synced");
  }

  return await getRepositoryTree(
    project.githubOwner,
    project.githubRepo,
    project.defaultBranch
  );
}