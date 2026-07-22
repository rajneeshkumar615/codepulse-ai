import { Response } from "express";
import {
  createProject,
  getUserProjects,
  updateProject,
  deleteProject,
  syncGithubRepository,
  getProjectRepositoryTree,
  getProjectAnalysis,
  analyzeProject,
  getProjectAnalysisHistory,
} from "../services/project.service";
import { AuthRequest } from "../middleware/auth.middleware";

export const createProjectController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const project = await createProject(userId, req.body);

    return res.status(201).json({
      success: true,
      project,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
};

export const getProjectsController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projects = await getUserProjects(userId);

    return res.json({
      success: true,
      projects,
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};

export const updateProjectController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projectId = req.params.id as string;

    const project = await updateProject(
      projectId,
      userId,
      req.body
    );

    return res.json({
      success: true,
      project,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteProjectController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projectId = req.params.id as string;

    const result = await deleteProject(projectId, userId);

    return res.json({
      success: true,
      message: result.message,
    });
  } catch (error: any) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const syncGithubRepositoryController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projectId = req.params.id as string;

    const project = await syncGithubRepository(projectId);

    return res.json({
      success: true,
      project,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getRepositoryTreeController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projectId = req.params.id as string;

    const result = await getProjectRepositoryTree(
      projectId,
      userId
    );

    return res.json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const analyzeRepositoryController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projectId = req.params.id as string;

    const result = await analyzeProject(
      projectId,
      userId
    );

    return res.json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/**
 * 📄 Get latest saved analysis for a project
 */
export const getProjectAnalysisController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const projectId = req.params.id as string;

    console.log(`Fetching analysis for project ${projectId}`);

    const result = await getProjectAnalysis(
      projectId,
      userId
    );

    return res.json({
      success: true,
      project: result.project,
      current: result.current,
      previous: result.previous,
    });
  } catch (error: any) {
    console.error("Analysis Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch analysis",
    });
  }
};

/**
 * 📄 Get analysis history for a project
 */
export const getProjectAnalysisHistoryController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    if (!id || Array.isArray(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project id",
      });
    }

    const history = await getProjectAnalysisHistory(
      id,
      userId
    );

    return res.json({
      success: true,
      history,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};