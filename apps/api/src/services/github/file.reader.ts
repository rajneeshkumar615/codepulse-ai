import { Octokit } from "@octokit/rest";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export async function getFileContent(
  owner: string,
  repo: string,
  path: string,
  branch: string
): Promise<string | null> {
  try {
    const { data } = await octokit.repos.getContent({
      owner,
      repo,
      path,
      ref: branch,
    });

    if (Array.isArray(data)) return null;
    if (!("content" in data)) return null;

    const content = Buffer.from(
      data.content,
      "base64"
    ).toString("utf8");

    // Skip extremely large files
    if (content.length > 20000) {
      return content.slice(0, 20000);
    }

    return content;
  } catch (error) {
console.warn(`Unable to load ${path}: ${String(error)}`);
    return null;
  }
}