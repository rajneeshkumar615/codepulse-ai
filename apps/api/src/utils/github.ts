/**
 * Parse a GitHub repository URL.
 *
 * Supported:
 * https://github.com/vercel/next.js
 * https://github.com/vercel/next.js.git
 * https://github.com/vercel/next.js/
 */
export function parseGithubUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname !== "github.com") {
      throw new Error("Only GitHub repositories are supported.");
    }

    const parts = parsed.pathname.split("/").filter(Boolean);

    if (parts.length < 2) {
      throw new Error("Invalid GitHub repository URL.");
    }

    return {
      owner: parts[0],
      repo: parts[1].replace(/\.git$/, ""),
    };
  } catch {
    throw new Error("Invalid GitHub URL.");
  }
}