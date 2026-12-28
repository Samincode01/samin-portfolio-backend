import { z } from "zod";

const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

export const objectIdParamSchema = z.object({
  id: z.string().regex(OBJECT_ID_REGEX, "Invalid MongoDB ObjectId"),
});

/**
 * Accepts either a local path starting with "/" (e.g., "/images/project.png")
 * or a valid HTTPS URL (e.g., ImgBB "https://i.ibb.co/...").
 */
export const mediaPathOrHttpsUrlSchema = z
  .string()
  .trim()
  .min(1, "Image path or URL is required")
  .refine(
    (val) => {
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
      message: "Must be a local path starting with '/' or a valid 'https://' URL",
    }
  );

export const optionalMediaPathOrHttpsUrlSchema = z
  .string()
  .trim()
  .optional()
  .default("")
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
      message: "Must be empty, a local path starting with '/', or a valid 'https://' URL",
    }
  );

export const optionalHttpUrlSchema = z
  .string()
  .trim()
  .optional()
  .default("")
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    {
      message: "Must be empty or a valid http(s) URL",
    }
  );
