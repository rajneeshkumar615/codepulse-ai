import { Router } from "express";
import GitHubService from "../services/github/github.service";
const router = Router();
const service = new GitHubService();

/**
 * TEST GITHUB ANALYSIS
 */
router.post("/analyze", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "GitHub URL is required",
      });
    }

    const data = await service.analyzeRepo(url);

    return res.json({
      success: true,
      data,
    });

  } catch (err: any) {
    console.error("GitHub analyze error:", err.message);

    return res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

export default router;