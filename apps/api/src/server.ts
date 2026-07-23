import "dotenv/config";

import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import projectRoutes from "./routes/project.routes";
import chatRoutes from "./routes/chat.routes";
import healthRoutes from "./routes/health.routes";
import aiRoutes from "./routes/ai.routes";

console.log("authRoutes:", authRoutes);
console.log("projectRoutes:", projectRoutes);
console.log("chatRoutes:", chatRoutes);
console.log("aiRoutes:", aiRoutes);
console.log("healthRoutes:", healthRoutes);

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "https://codepulse-ai-web.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("CORS blocked"));
    },
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/ai", aiRoutes);
app.use("/health", healthRoutes);

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`🚀 API running on http://localhost:${PORT}`);
});