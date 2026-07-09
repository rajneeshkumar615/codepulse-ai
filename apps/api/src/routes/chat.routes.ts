import express from "express";
import { askRepoQuestion } from "../services/chat/repo.chat";

const router = express.Router();

// temporary in-memory store (later replace with DB)
let latestAnalysis: any = null;

export function setLatestAnalysis(data: any) {
  latestAnalysis = data;
}

router.post("/ask", (req, res) => {
  try {
    const { question } = req.body;

    const result = askRepoQuestion({
      question,
      analysis: latestAnalysis || {},
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

export default router;