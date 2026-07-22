import { Router } from "express";
import { fileChat } from "../services/chat/file.chat.service";

const router = Router();

router.post("/", async (req, res) => {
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