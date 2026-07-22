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
  try {
    console.log("Fetching:", owner, repo);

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
  } catch (error: any) {
    console.log("GitHub Error Status:", error.status);
    console.log("GitHub Error:", error.response?.data);

    throw error;
  }
}



/**
 * Fetch complete repository file tree
 */
export async function getRepositoryTree(
  owner: string,
  repo: string,
  branch: string
) {
  const repository = await getRepository(owner, repo);
  console.log("Owner:", owner);
  console.log("Repo:", repo);
  console.log("Branch:", branch);

  // Get the branch information first
  const { data: branchData } = await octokit.repos.getBranch({
    owner,
    repo,
    branch,
  });

  console.log("Commit SHA:", branchData.commit.sha);

  // Use the commit SHA
  const { data } = await octokit.git.getTree({
    owner,
    repo,
    tree_sha: branchData.commit.sha,
    recursive: "true",
  });

  console.log("Files found:", data.tree.length);

  const files = data.tree.filter((item) => item.type === "blob");
  const folders = data.tree.filter((item) => item.type === "tree");

  return {
    tree: data.tree,
    stats: {
      totalFiles: files.length,
      totalFolders: folders.length,
    },
  };
}