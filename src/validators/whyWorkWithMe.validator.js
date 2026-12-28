import { z } from "zod";

export const createWhyWorkWithMeSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  description: z.string().trim().min(1, "Description is required").max(1000),
  icon: z.string().trim().min(1, "Icon is required").max(120),
  order: z.coerce.number().int().min(0).optional().default(0),
});

export const updateWhyWorkWithMeSchema = createWhyWorkWithMeSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
