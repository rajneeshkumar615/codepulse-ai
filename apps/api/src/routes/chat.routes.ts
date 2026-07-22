import { Router } from "express";
import { repositoryChat } from "../services/chat/repository.chat.service";
import { fileChat } from "../services/chat/file.chat.service";

const router = Router();

router.post("/ask", async (req, res) => {
  try {
    const { projectId, question } = req.body;

    if (!projectId || !question) {
      return res.status(400).json({
        success: false,
        message: "projectId and question are required",
      });
    }

    const answer = await repositoryChat(
      projectId,
      question
    );

    const confidence = answer.startsWith(
      "Cannot be determined"
    )
      ? 40
      : 90;

    return res.json({
      success: true,
      data: {
        answer,
        confidence,
        references: [
          "Repository Analysis",
          "Repository Context",
        ],
      },
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

router.post("/file", async (req, res) => {
  try {
    const {
      projectId,
      filePath,
      question,
    } = req.body;

    if (!projectId || !filePath || !question) {
      return res.status(400).json({
        success: false,
        message:
          "projectId, filePath and question are required.",
      });
    }

    const answer = await fileChat(
      projectId,
      filePath,
      question
    );

    return res.json({
      success: true,
      data: {
        answer,
      },
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message:
        error.message ??
        "Unable to explain repository file.",
    });
  }
});

export default router;