import { prisma } from "../../utils/prisma";
import { getFileContent } from "./file.reader";

export async function getRepositoryFileContent(
  projectId: string,
  filePath: string
) {
  const project = await prisma.project.findUnique({
    where: {
      id: projectId,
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
    throw new Error("Repository not synced.");
  }

  return getFileContent(
    project.githubOwner,
    project.githubRepo,
    filePath,
    project.defaultBranch
  );
}