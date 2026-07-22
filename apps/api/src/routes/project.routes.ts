import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { getProjectAnalysisHistoryController } from "../controllers/project.controller";
import {
  createProjectController,
  getProjectsController,
  updateProjectController,
  deleteProjectController,
  syncGithubRepositoryController,
  getRepositoryTreeController,
  getProjectAnalysisController,
  analyzeRepositoryController,
} from "../controllers/project.controller";
import {
  exportJsonController,
  exportMarkdownController,
} from "../controllers/export.controller";

const router = Router();

// Create Project
router.post("/", authMiddleware, createProjectController);

// Get All Projects
router.get("/", authMiddleware, getProjectsController);

// Update Project
router.put("/:id", authMiddleware, updateProjectController);

router.delete(
  "/:id",
  authMiddleware,
  deleteProjectController
);

// Sync GitHub Repository
router.post("/:id/sync", authMiddleware, syncGithubRepositoryController);

// Analyze Repository (trigger new AI analysis)
router.post(
  "/:id/analyze",
  authMiddleware,
  analyzeRepositoryController
);

// Analyze Repository (fetch tree + generate + save analysis)
router.get("/:id/tree", authMiddleware, getRepositoryTreeController);

// Get Latest Saved Analysis
router.get(
  "/:id/analysis",
  authMiddleware,
  getProjectAnalysisController
);

// Get Analysis History
router.get(
  "/:id/analysis/history",
  authMiddleware,
  getProjectAnalysisHistoryController
);

// Export Analysis (JSON)
router.get(
  "/:id/export/json",
  authMiddleware,
  exportJsonController
);

// Export Analysis (Markdown)
router.get(
  "/:id/export/markdown",
  authMiddleware,
  exportMarkdownController
);

export default router;