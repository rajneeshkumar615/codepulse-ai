import AdmZip from "adm-zip";
import fs from "fs";

export function extractZip(
  zipPath: string,
  outputDirectory: string
) {
  if (!fs.existsSync(zipPath)) {
    throw new Error("ZIP file not found.");
  }

  const zip = new AdmZip(zipPath);

  zip.extractAllTo(outputDirectory, true);

  const folders = fs
    .readdirSync(outputDirectory)
    .filter((file) =>
      fs.statSync(
        `${outputDirectory}/${file}`
      ).isDirectory()
    );

  if (folders.length === 0) {
    throw new Error(
      "Repository extraction failed."
    );
  }

  return `${outputDirectory}/${folders[0]}`;
}