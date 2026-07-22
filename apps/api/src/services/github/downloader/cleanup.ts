import fs from "fs";

export function cleanupDirectory(
  directory: string
) {
  try {
    if (fs.existsSync(directory)) {
      fs.rmSync(directory, {
        recursive: true,
        force: true,
      });
    }
  } catch (error) {
    console.error(
      "Cleanup failed:",
      error
    );
  }
}