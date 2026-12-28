import { z } from "zod";
import { optionalMediaPathOrHttpsUrlSchema } from "./common.validator.js";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const optionalPublishedAtSchema = z.preprocess(
  (val) => (val === "" || val === null ? undefined : val),
  z
    .union([z.string().trim().min(1), z.date()])
    .transform((val, ctx) => {
      const parsed = val instanceof Date ? val : new Date(val);
      if (Number.isNaN(parsed.getTime())) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Invalid publishedAt date",
        });
        return z.NEVER;
      }
      return parsed;
    })
    .optional()
);

const blogBaseFields = {
  title: z.string().trim().min(1, "Title is required").max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      SLUG_REGEX,
      "Slug must contain only lowercase letters, numbers, and hyphens"
    )
    .max(200)
    .optional(),
  coverImage: optionalMediaPathOrHttpsUrlSchema,
  excerpt: z.string().trim().min(1, "Excerpt is required").max(600),
  content: z.string().min(1, "Content is required"),
  tags: z
    .array(z.string().trim().min(1).max(50))
    .max(20)
    .optional()
    .default([]),
  isPublished: z.boolean().optional().default(false),
};

export const createBlogSchema = z.object({
  ...blogBaseFields,
  publishedAt: optionalPublishedAtSchema.transform((val) => val ?? new Date()),
});

export const updateBlogSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required").max(200).optional(),
    slug: blogBaseFields.slug,
    coverImage: z
      .string()
      .trim()
      .refine(
        (val) => {
          if (!val) return true;
          if (val.startsWith("/")) {
            return !val.startsWith("//") && !/\s/.test(val);
          }
          try {
            const parsed = new URL(val);
            return parsed.protocol === "https:";
          } catch {
            return false;
          }
        },
        {
          message:
            "Must be empty, a local path starting with '/', or a valid 'https://' URL",
        }
      )
      .optional(),
    excerpt: z.string().trim().min(1, "Excerpt is required").max(600).optional(),
    content: z.string().min(1, "Content is required").optional(),
    tags: z.array(z.string().trim().min(1).max(50)).max(20).optional(),
    isPublished: z.boolean().optional(),
    publishedAt: optionalPublishedAtSchema,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });
