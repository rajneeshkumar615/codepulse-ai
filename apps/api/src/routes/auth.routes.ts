import { Router } from "express";
import {
  testAuth,
  register,
  login,
  profile,
} from "../controllers/auth.controller";

import { validate } from "../middleware/validate.middleware";
import { authMiddleware } from "../middleware/auth.middleware";

import {
  registerSchema,
  loginSchema,
} from "../validators/auth.validator";

const router = Router();

// test route
router.get("/test", testAuth);

// auth routes
router.post("/register", validate(registerSchema), register);

router.post("/login", validate(loginSchema), login);

// protected route
router.get("/profile", authMiddleware, profile);

export default router;