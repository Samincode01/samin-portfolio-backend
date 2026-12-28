import mongoose from "mongoose";

const sectionHeaderSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const badgeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const footerQuickLinkSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const siteContentSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: "site_content",
      unique: true,
      immutable: true,
      select: false,
    },
    hero: {
      headline: { type: String, required: true, trim: true },
      subtitle: { type: String, default: "", trim: true },
      ctaPrimary: { type: String, default: "", trim: true },
      ctaSecondary: { type: String, default: "", trim: true },
    },
    aboutCard: {
      name: { type: String, required: true, trim: true },
      role: { type: String, default: "", trim: true },
      degree: { type: String, default: "", trim: true },
      years: { type: String, default: "", trim: true },
      avatarUrl: { type: String, default: "", trim: true },
    },
    sectionHeaders: {
      services: { type: sectionHeaderSchema, required: true },
      projects: { type: sectionHeaderSchema, required: true },
      whyWorkWithMe: { type: sectionHeaderSchema, required: true },
      blogs: { type: sectionHeaderSchema, required: true },
      contact: { type: sectionHeaderSchema, required: true },
    },
    whyLeft: {
      headline: { type: String, required: true, trim: true },
      subtitle: { type: String, default: "", trim: true },
      badges: { type: [badgeSchema], default: [] },
    },
    contact: {
      contactHeading: { type: String, default: "Contact Me", trim: true },
      contactSubheading: { type: String, default: "Direct Contact", trim: true },
      directContactTitle: { type: String, default: "Direct Contact", trim: true },
      contactDescription: { type: String, default: "", trim: true },
      bio: { type: String, default: "", trim: true },
      contactEmail: { type: String, default: "", trim: true },
      email: { type: String, required: true, trim: true },
      linkedinLabel: { type: String, default: "", trim: true },
      linkedinUrl: { type: String, default: "", trim: true },
      githubUrl: { type: String, default: "", trim: true },
      whatsappNumber: { type: String, default: "", trim: true },
      whatsappLabel: { type: String, default: "Chat on WhatsApp", trim: true },
      whatsappUrl: { type: String, default: "", trim: true },
      socialLinks: {
        github: { type: String, default: "", trim: true },
        linkedin: { type: String, default: "", trim: true },
        facebook: { type: String, default: "", trim: true },
      },
    },
    resumeUrl: { type: String, default: "/resume/resume.pdf", trim: true },
    resumeFileName: { type: String, default: "resume.pdf", trim: true },
    heroImage: { type: String, default: "/images/hero.jpg", trim: true },
    footerBrandName: { type: String, default: "SAMIN", trim: true },
    footerDescription: { type: String, default: "", trim: true },
    footerQuickLinksHeading: {
      type: String,
      default: "QUICK LINKS",
      trim: true,
    },
    footerSocialLinksHeading: {
      type: String,
      default: "SOCIAL LINKS",
      trim: true,
    },
    footerQuickLinks: { type: [footerQuickLinkSchema], default: [] },
    footerCopyright: {
      type: String,
      default: "Copyright © {year} by SAMIN | All Rights Reserved.",
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const SiteContent = mongoose.model("SiteContent", siteContentSchema);
