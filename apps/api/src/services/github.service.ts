import { Octokit } from "@octokit/rest";

const octokit = new Octokit();

export async function getRepository(owner: string, repo: string) {
  const { data } = await octokit.repos.get({
    owner,
    repo,
  });

  return {
    owner: data.owner.login,
    repo: data.name,
    defaultBranch: data.default_branch,
    stars: data.stargazers_count,
    forks: data.forks_count,
    language: data.language,
  };
}
export async function getRepositoryTree(
  owner: string,
  repo: string,
  branch: string
) {
  const { data } = await octokit.git.getTree({
    owner,
    repo,
    tree_sha: branch, // GitHub accepts a branch name here
    recursive: "true",
  });

  return data.tree;
}