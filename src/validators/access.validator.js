import { z } from "zod";

export const allowAdminSchema = z.object({
  email: z
    .string()
    .trim()
    .email("A valid email address is required")
    .transform((v) => v.toLowerCase()),
  role: z.enum(["admin"]).optional().default("admin"),
  name: z.string().trim().min(1).max(120).optional(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128)
    .optional(),
});

export const revokeAdminSchema = z.object({
  email: z
    .string()
    .trim()
    .email("A valid email address is required")
    .transform((v) => v.toLowerCase()),
  deleteAccount: z.boolean().optional().default(false),
});
