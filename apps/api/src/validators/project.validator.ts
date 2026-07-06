import { z } from "zod";

export const createProjectSchema = z.object({
  body: z.object({
    name: z.string().min(3),
    description: z.string().min(10),
    githubUrl: z.string().url(),
  }),
});

export const updateProjectSchema = z.object({
  body: z.object({
    name: z.string().min(3).optional(),
    description: z.string().min(10).optional(),
    githubUrl: z.string().url().optional(),
  }),
});