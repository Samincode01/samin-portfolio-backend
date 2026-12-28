import { z } from "zod";

export const createEducationSchema = z.object({
  degree: z.string().trim().min(1, "Degree is required").max(200),
  institute: z.string().trim().min(1, "Institute is required").max(200),
  session: z.string().trim().min(1, "Session is required").max(100),
  cgpa: z.string().trim().max(80).optional().default(""),
  location: z.string().trim().max(120).optional().default(""),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().trim().max(2000).optional().default(""),
  highlights: z
    .array(z.string().trim().min(1).max(500))
    .max(20)
    .optional()
    .default([]),
  order: z.coerce.number().int().min(0).optional().default(0),
  isVisible: z.boolean().optional().default(true),
});

export const updateEducationSchema = z
  .object({
    degree: z.string().trim().min(1, "Degree is required").max(200).optional(),
    institute: z
      .string()
      .trim()
      .min(1, "Institute is required")
      .max(200)
      .optional(),
    session: z.string().trim().min(1, "Session is required").max(100).optional(),
    cgpa: z.string().trim().max(80).optional(),
    location: z.string().trim().max(120).optional(),
    isCurrent: z.boolean().optional(),
    description: z.string().trim().max(2000).optional(),
    highlights: z.array(z.string().trim().min(1).max(500)).max(20).optional(),
    order: z.coerce.number().int().min(0).optional(),
    isVisible: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
