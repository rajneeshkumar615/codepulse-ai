import fs from "fs";
import os from "os";
import path from "path";

const ROOT = path.join(os.tmpdir(), "codepulse-ai");

function ensureRoot() {
  if (!fs.existsSync(ROOT)) {
    fs.mkdirSync(ROOT, { recursive: true });
  }
}

export function createRepositoryDirectory(
  owner: string,
  repo: string
): string {
  ensureRoot();

  const folder = path.join(
    ROOT,
    `${owner}-${repo}-${Date.now()}`
  );

  fs.mkdirSync(folder, {
    recursive: true,
  });

  return folder;
}

export function getZipPath(
  directory: string
) {
  return path.join(directory, "repository.zip");
}

export function getExtractedPath(
  directory: string
) {
  return path.join(directory, "repository");
}