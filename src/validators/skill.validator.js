import { z } from "zod";

export const createSkillSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(80),
  percentage: z.coerce
    .number()
    .int("Percentage must be an integer")
    .min(0, "Percentage must be at least 0")
    .max(100, "Percentage cannot exceed 100"),
  category: z.string().trim().min(1, "Category is required").max(80),
  icon: z.string().trim().min(1).max(60).optional().default("code"),
  order: z.coerce.number().int().min(0).optional().default(0),
});

export const updateSkillSchema = createSkillSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
