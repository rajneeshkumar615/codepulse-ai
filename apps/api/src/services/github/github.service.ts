

export default class GitHubService {
  async analyzeRepo(url: string) {
    return {
      success: true,
      url,
      message: "GitHub service is working",
    };
  }
}