import { Router } from "express";
import { generateReadmeController } from "../controllers/ai.controller";

const router = Router();

router.post("/generate-readme", generateReadmeController);

export default router;