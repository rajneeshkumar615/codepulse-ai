import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      console.log("Validation Body:", req.body);
      console.log("Validation Errors:", result.error.issues);

      return res.status(400).json({
        success: false,
        errors: result.error.flatten(),
        issues: result.error.issues,
      });
    }

    req.body = result.data;

    next();
  };