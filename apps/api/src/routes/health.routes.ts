import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "CodePulse AI API",
    timestamp: new Date().toISOString(),
  });
});

export default router;