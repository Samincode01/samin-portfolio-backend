import { z } from "zod";
import {
  optionalHttpUrlSchema,
  optionalMediaPathOrHttpsUrlSchema,
} from "./common.validator.js";

const httpUrlOrEmpty = z
  .string()
  .trim()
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
    { message: "Must be empty or a valid http(s) URL" }
  );

const resumeUrlOrEmpty = z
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
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    {
      message:
        "Must be empty, a local path starting with '/', or a valid http(s) URL",
    }
  );

const emailOrEmpty = z
  .string()
  .trim()
  .refine((val) => !val || z.string().email().safeParse(val).success, {
    message: "Must be empty or a valid email address",
  });

const mediaOrEmpty = z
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
  );

const sectionHeaderSchema = z.object({
  title: z.string().trim().min(1, "Section title is required").max(160),
  subtitle: z.string().trim().max(500).optional().default(""),
});

const partialSectionHeaderSchema = z.object({
  title: z.string().trim().min(1, "Section title is required").max(160).optional(),
  subtitle: z.string().trim().max(500).optional(),
});

const badgeSchema = z.object({
  title: z.string().trim().min(1, "Badge title is required").max(100),
  subtitle: z.string().trim().max(240).optional().default(""),
});

const socialLinksSchema = z.object({
  github: optionalHttpUrlSchema,
  linkedin: optionalHttpUrlSchema,
  facebook: optionalHttpUrlSchema,
});

const partialSocialLinksSchema = z.object({
  github: httpUrlOrEmpty.optional(),
  linkedin: httpUrlOrEmpty.optional(),
  facebook: httpUrlOrEmpty.optional(),
});

const footerQuickLinkSchema = z.object({
  label: z.string().trim().min(1, "Link label is required").max(80),
  href: z
    .string()
    .trim()
    .min(1, "Link href is required")
    .max(300)
    .refine(
      (val) => {
        if (val.startsWith("/") || val.startsWith("#")) return !/\s/.test(val);
        try {
          const parsed = new URL(val);
          return parsed.protocol === "http:" || parsed.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Href must be a relative path, hash link, or http(s) URL" }
    ),
});

export const siteContentSchema = z.object({
  hero: z.object({
    headline: z.string().trim().min(1, "Hero headline is required").max(200),
    subtitle: z.string().trim().max(600).optional().default(""),
    ctaPrimary: z.string().trim().max(80).optional().default(""),
    ctaSecondary: z.string().trim().max(80).optional().default(""),
  }),
  aboutCard: z.object({
    name: z.string().trim().min(1, "About card name is required").max(120),
    role: z.string().trim().max(160).optional().default(""),
    degree: z.string().trim().max(160).optional().default(""),
    years: z.string().trim().max(80).optional().default(""),
    avatarUrl: optionalMediaPathOrHttpsUrlSchema,
  }),
  sectionHeaders: z.object({
    services: sectionHeaderSchema,
    projects: sectionHeaderSchema,
    whyWorkWithMe: sectionHeaderSchema,
    blogs: sectionHeaderSchema,
    contact: sectionHeaderSchema,
  }),
  whyLeft: z.object({
    headline: z.string().trim().min(1, "Why-left headline is required").max(200),
    subtitle: z.string().trim().max(600).optional().default(""),
    badges: z.array(badgeSchema).max(12).optional().default([]),
  }),
  contact: z.object({
    contactHeading: z.string().trim().max(160).optional().default("Contact Me"),
    contactSubheading: z
      .string()
      .trim()
      .max(160)
      .optional()
      .default("Direct Contact"),
    directContactTitle: z
      .string()
      .trim()
      .max(160)
      .optional()
      .default("Direct Contact"),
    contactDescription: z.string().trim().max(1000).optional().default(""),
    bio: z.string().trim().max(1000).optional().default(""),
    contactEmail: emailOrEmpty.optional().default(""),
    email: z.string().trim().email("Contact email must be a valid email"),
    linkedinLabel: z.string().trim().max(120).optional().default(""),
    linkedinUrl: optionalHttpUrlSchema,
    githubUrl: optionalHttpUrlSchema,
    whatsappNumber: z.string().trim().max(40).optional().default(""),
    whatsappLabel: z
      .string()
      .trim()
      .max(120)
      .optional()
      .default("Chat on WhatsApp"),
    whatsappUrl: optionalHttpUrlSchema,
    socialLinks: socialLinksSchema.optional().default({
      github: "",
      linkedin: "",
      facebook: "",
    }),
  }),
  resumeUrl: resumeUrlOrEmpty.optional().default("/resume/resume.pdf"),
  resumeFileName: z.string().trim().max(200).optional().default("resume.pdf"),
  heroImage: mediaOrEmpty.optional().default("/images/hero.jpg"),
  footerBrandName: z.string().trim().max(100).optional().default("SAMIN"),
  footerDescription: z.string().trim().max(600).optional().default(""),
  footerQuickLinksHeading: z
    .string()
    .trim()
    .max(100)
    .optional()
    .default("QUICK LINKS"),
  footerSocialLinksHeading: z
    .string()
    .trim()
    .max(100)
    .optional()
    .default("SOCIAL LINKS"),
  footerQuickLinks: z.array(footerQuickLinkSchema).max(20).optional().default([]),
  footerCopyright: z
    .string()
    .trim()
    .max(300)
    .optional()
    .default("Copyright © {year} by SAMIN | All Rights Reserved."),
});

export const updateSiteContentSchema = z
  .object({
    hero: z
      .object({
        headline: z.string().trim().min(1).max(200).optional(),
        subtitle: z.string().trim().max(600).optional(),
        ctaPrimary: z.string().trim().max(80).optional(),
        ctaSecondary: z.string().trim().max(80).optional(),
      })
      .optional(),
    aboutCard: z
      .object({
        name: z.string().trim().min(1).max(120).optional(),
        role: z.string().trim().max(160).optional(),
        degree: z.string().trim().max(160).optional(),
        years: z.string().trim().max(80).optional(),
        avatarUrl: mediaOrEmpty.optional(),
      })
      .optional(),
    sectionHeaders: z
      .object({
        services: partialSectionHeaderSchema.optional(),
        projects: partialSectionHeaderSchema.optional(),
        whyWorkWithMe: partialSectionHeaderSchema.optional(),
        blogs: partialSectionHeaderSchema.optional(),
        contact: partialSectionHeaderSchema.optional(),
      })
      .optional(),
    whyLeft: z
      .object({
        headline: z.string().trim().min(1).max(200).optional(),
        subtitle: z.string().trim().max(600).optional(),
        badges: z.array(badgeSchema).max(12).optional(),
      })
      .optional(),
    contact: z
      .object({
        contactHeading: z.string().trim().max(160).optional(),
        contactSubheading: z.string().trim().max(160).optional(),
        directContactTitle: z.string().trim().max(160).optional(),
        contactDescription: z.string().trim().max(1000).optional(),
        bio: z.string().trim().max(1000).optional(),
        contactEmail: emailOrEmpty.optional(),
        email: z.string().trim().email("Contact email must be a valid email").optional(),
        linkedinLabel: z.string().trim().max(120).optional(),
        linkedinUrl: httpUrlOrEmpty.optional(),
        githubUrl: httpUrlOrEmpty.optional(),
        whatsappNumber: z.string().trim().max(40).optional(),
        whatsappLabel: z.string().trim().max(120).optional(),
        whatsappUrl: httpUrlOrEmpty.optional(),
        socialLinks: partialSocialLinksSchema.optional(),
      })
      .optional(),
    resumeUrl: resumeUrlOrEmpty.optional(),
    resumeFileName: z.string().trim().max(200).optional(),
    heroImage: mediaOrEmpty.optional(),
    footerBrandName: z.string().trim().max(100).optional(),
    footerDescription: z.string().trim().max(600).optional(),
    footerQuickLinksHeading: z.string().trim().max(100).optional(),
    footerSocialLinksHeading: z.string().trim().max(100).optional(),
    footerQuickLinks: z.array(footerQuickLinkSchema).max(20).optional(),
    footerCopyright: z.string().trim().max(300).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one site content section must be provided",
  });
