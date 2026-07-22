import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import {
  testAuthService,
  registerUser,
  loginUser,
} from "../services/auth.service";

import { AuthRequest } from "../middleware/auth.middleware";

export const testAuth = (_req: Request, res: Response) => {
  const result = testAuthService();

  return res.json({
    success: true,
    message: "Auth system working",
    data: result,
  });
};

export const register = async (req: Request, res: Response) => {
  console.log(req.body);

  try {
    const result = await registerUser(req.body);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result,
    });
  } catch (error) {
  console.log("REGISTER ERROR:", error);

  return res.status(400).json({
    success: false,
    error,
    message:
      error instanceof Error ? error.message : "Registration failed",
  });
}
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await loginUser(req.body);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error instanceof Error ? error.message : "Login failed",
    });
  }
};

export const profile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    return res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};