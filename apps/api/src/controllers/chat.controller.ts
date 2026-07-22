import { Response } from "express";
import { AuthRequest } from "../middleware/auth.middleware";
import { repositoryChat } from "../services/chat/repository.chat.service";

export async function repositoryChatController(
  req: AuthRequest,
  res: Response
) {
  try {
    const { projectId, question } = req.body;

    const answer = await repositoryChat(
      projectId,
      question
    );

    return res.json({
      success: true,
      answer,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}