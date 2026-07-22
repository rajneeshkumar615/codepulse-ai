import axios from "axios";

const BASE_URL = "https://api.github.com";

export class GitHubClient {
  private token = process.env.GITHUB_TOKEN;

  private headers() {
    return {
      Authorization: this.token ? `Bearer ${this.token}` : "",
      Accept: "application/vnd.github+json",
    };
  }

  async getRepo(owner: string, repo: string) {
    const res = await axios.get(
      `${BASE_URL}/repos/${owner}/${repo}`,
      { headers: this.headers() }
    );
    return res.data;
  }

  async getBranches(owner: string, repo: string) {
    const res = await axios.get(
      `${BASE_URL}/repos/${owner}/${repo}/branches`,
      { headers: this.headers() }
    );
    return res.data;
  }

  async getCommitSHA(owner: string, repo: string, branch: string) {
    const res = await axios.get(
      `${BASE_URL}/repos/${owner}/${repo}/branches/${branch}`,
      { headers: this.headers() }
    );
    return res.data.commit.sha;
  }

  async getTree(owner: string, repo: string, sha: string) {
    const res = await axios.get(
      `${BASE_URL}/repos/${owner}/${repo}/git/trees/${sha}?recursive=1`,
      { headers: this.headers() }
    );
    return res.data;
  }
}