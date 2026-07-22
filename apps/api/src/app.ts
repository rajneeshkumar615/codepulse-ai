import express from "express";

import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes";
import githubRoutes from "./routes/github.routes";
import aiRoutes from "./routes/ai.routes";
import healthRoutes from "./routes/health.routes";

const app = express();

//
// Global middleware
//
app.use(express.json());

//
// Request logger
//
app.use((req, _res, next) => {
  console.log("METHOD:", req.method);
  console.log("URL:", req.url);
  console.log("BODY:", req.body);
  next();
});

//
// Health check
//
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "codepulse-api",
    time: new Date().toISOString(),
  });
});

//
// API Routes
//
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/ai", aiRoutes);
app.use("/health", healthRoutes);

export default app;