import { Request, Response } from "express";
import { generateReadme } from "../services/ai.service";
export const generateReadmeController = async (req: Request, res: Response) => {
  try {
    const { name, description, githubUrl } = req.body || {};

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "name is required",
      });
    }

    const readme = await generateReadme({
      name,
      description,
      githubUrl,
    });

    return res.json({
      success: true,
      readme,
    });
  } catch (error: any) {
    console.error("AI ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "AI generation failed",
    });
  }
};