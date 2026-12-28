import { z } from "zod";

export const createExperienceSchema = z.object({
  role: z.string().trim().min(1, "Role is required").max(160),
  company: z.string().trim().min(1, "Company is required").max(160),
  duration: z.string().trim().min(1, "Duration is required").max(100),
  location: z.string().trim().max(120).optional().default(""),
  employmentType: z.string().trim().max(80).optional().default(""),
  isCurrent: z.boolean().optional().default(false),
  description: z.string().trim().max(2000).optional().default(""),
  responsibilities: z
    .array(z.string().trim().min(1).max(600))
    .max(20)
    .optional()
    .default([]),
  technologies: z
    .array(z.string().trim().min(1).max(60))
    .max(30)
    .optional()
    .default([]),
  order: z.coerce.number().int().min(0).optional().default(0),
  isVisible: z.boolean().optional().default(true),
});

export const updateExperienceSchema = z
  .object({
    role: z.string().trim().min(1, "Role is required").max(160).optional(),
    company: z.string().trim().min(1, "Company is required").max(160).optional(),
    duration: z.string().trim().min(1, "Duration is required").max(100).optional(),
    location: z.string().trim().max(120).optional(),
    employmentType: z.string().trim().max(80).optional(),
    isCurrent: z.boolean().optional(),
    description: z.string().trim().max(2000).optional(),
    responsibilities: z
      .array(z.string().trim().min(1).max(600))
      .max(20)
      .optional(),
    technologies: z.array(z.string().trim().min(1).max(60)).max(30).optional(),
    order: z.coerce.number().int().min(0).optional(),
    isVisible: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
