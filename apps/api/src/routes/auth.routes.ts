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

//
// 🧪 TEST ROUTE (no auth needed)
//
router.get("/test", testAuth);

//
// 🔐 AUTH ROUTES
//

// REGISTER USER
router.post(
  "/register",
  validate(registerSchema),
  register
);

// LOGIN USER
router.post(
  "/login",
  validate(loginSchema),
  login
);

//
// 🔒 PROTECTED ROUTE
// (requires JWT token)
//
router.get(
  "/profile",
  authMiddleware,
  profile
);

export default router;