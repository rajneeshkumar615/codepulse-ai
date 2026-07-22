import fs from "fs";
import path from "path";

import {
  createRepositoryDirectory,
  getZipPath,
  getExtractedPath,
} from "./temp.directory";

import { extractZip } from "./zip.extractor";

export async function downloadRepository(
  owner: string,
  repo: string,
  branch: string
) {
  const directory =
    createRepositoryDirectory(
      owner,
      repo
    );

  const zipPath =
    getZipPath(directory);

  const extractPath =
    getExtractedPath(directory);

  const url =
    `https://github.com/${owner}/${repo}/archive/refs/heads/${branch}.zip`;

  const response =
    await fetch(url);

  if (!response.ok) {
    throw new Error(
      "Failed to download repository."
    );
  }

  const buffer =
    Buffer.from(
      await response.arrayBuffer()
    );

  fs.writeFileSync(
    zipPath,
    buffer
  );

  return extractZip(
    zipPath,
    extractPath
  );
}