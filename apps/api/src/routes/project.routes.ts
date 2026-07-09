import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";

import {
  createProjectController,
  getProjectsController,
  updateProjectController,
  deleteProjectController,
  syncGithubRepositoryController,
  getRepositoryTreeController,
  getProjectAnalysisController,
} from "../controllers/project.controller";

const router = Router();

// Create Project
router.post("/", authMiddleware, createProjectController);

// Get All Projects
router.get("/", authMiddleware, getProjectsController);

// Update Project
router.put("/:id", authMiddleware, updateProjectController);

// Delete Project
router.delete("/:id", authMiddleware, deleteProjectController);

// Sync GitHub Repository
router.post("/:id/sync", authMiddleware, syncGithubRepositoryController);

// Analyze Repository (fetch tree + generate + save analysis)
router.get("/:id/tree", authMiddleware, getRepositoryTreeController);

// Get Latest Saved Analysis
router.get(
  "/:id/analysis",
  authMiddleware,
  getProjectAnalysisController
);

export default router;