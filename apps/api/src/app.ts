import express from "express";
import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes";
import aiRoutes from "./routes/ai.routes"; // ✅ MUST exist

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "codepulse-api",
    time: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/ai", aiRoutes); // ✅ THIS LINE IS REQUIRED
app.use(express.json());

app.use((req, _res, next) => {
  console.log("METHOD:", req.method);
  console.log("BODY:", req.body);
  next();
});
export default app;