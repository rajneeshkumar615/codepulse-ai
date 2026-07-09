import { Octokit } from "@octokit/rest";

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});


/**
 * Fetch GitHub repository metadata
 */
export async function getRepository(
  owner: string,
  repo: string
) {

  const { data } = await octokit.repos.get({
    owner,
    repo,
  });


  return {

    // Basic Identity
    owner: data.owner.login,
    repo: data.name,
    fullName: data.full_name,

    // Repository Information
    description: data.description ?? "",
    homepage: data.homepage ?? null,

    // Git Information
    defaultBranch: data.default_branch,

    // Repository Statistics
    stars: data.stargazers_count,
    forks: data.forks_count,
    watchers: data.watchers_count,
    subscribers: data.subscribers_count,

    // Development Information
    language: data.language,
    topics: data.topics ?? [],

    // Repository Status
    visibility: data.visibility,
    isPrivate: data.private,

    // Issues / Activity
    openIssues: data.open_issues_count,

    createdAt: data.created_at,
    updatedAt: data.updated_at,
    pushedAt: data.pushed_at,

    // License
    license:
      data.license?.name ?? null,

    // Size
    size:
      data.size,

  };

}



/**
 * Fetch complete repository file tree
 */
export async function getRepositoryTree(
  owner: string,
  repo: string,
  branch: string
) {

  const { data } =
    await octokit.git.getTree({

      owner,
      repo,

      tree_sha: branch,

      recursive: "true",

    });


  return data.tree;

}