import { z } from "zod";
import {
  mediaPathOrHttpsUrlSchema,
  optionalHttpUrlSchema,
} from "./common.validator.js";

export const createProjectSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(160),
  description: z.string().trim().min(1, "Description is required").max(1000),
  thumbnail: mediaPathOrHttpsUrlSchema,
  techStack: z
    .array(z.string().trim().min(1).max(60))
    .max(30)
    .optional()
    .default([]),
  category: z.string().trim().min(1, "Category is required").max(80),
  liveUrl: optionalHttpUrlSchema,
  githubUrl: optionalHttpUrlSchema,
  details: z.string().trim().max(20000).optional().default(""),
  isFeatured: z.boolean().optional().default(false),
  order: z.coerce.number().int().min(0).optional().default(0),
});

export const updateProjectSchema = createProjectSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
