import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";

import {
  createProjectController,
  getProjectsController,
  updateProjectController,
  deleteProjectController,
  syncGithubRepositoryController,
  getRepositoryTreeController,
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

// Get Repository Tree
router.get("/:id/tree", authMiddleware, getRepositoryTreeController);

export default router;