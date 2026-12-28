import { SiteContent } from "../models/SiteContent.js";
import { Project } from "../models/Project.js";
import { Service } from "../models/Service.js";
import { WhyWorkWithMe } from "../models/WhyWorkWithMe.js";
import { Blog } from "../models/Blog.js";
import { Skill } from "../models/Skill.js";
import { Experience } from "../models/Experience.js";
import { Education } from "../models/Education.js";
import { cache } from "../utils/cache.js";
import { sendSuccess } from "../utils/apiResponse.js";

const PORTFOLIO_CACHE_KEY = "public:portfolio";

export async function getHealth(_req, res) {
  return sendSuccess(res, {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
}

export async function getPortfolio(_req, res, next) {
  try {
    const data = await cache.getOrSet(PORTFOLIO_CACHE_KEY, async () => {
      const [
        siteContent,
        featuredProjects,
        projectsCount,
        services,
        whyWorkWithMe,
        recentBlogs,
        skills,
        experiences,
        education,
      ] = await Promise.all([
        SiteContent.findOne().lean(),
        Project.find({ isFeatured: true }).sort({ order: 1, createdAt: -1 }).lean(),
        Project.countDocuments(),
        Service.find().sort({ order: 1, createdAt: 1 }).lean(),
        WhyWorkWithMe.find().sort({ order: 1, createdAt: 1 }).lean(),
        Blog.find({ isPublished: true })
          .sort({ publishedAt: -1, createdAt: -1 })
          .limit(6)
          .select("-content")
          .lean(),
        Skill.find().sort({ order: 1, createdAt: 1 }).lean(),
        Experience.find({ isVisible: { $ne: false } })
          .sort({ order: 1, createdAt: -1 })
          .lean(),
        Education.find({ isVisible: { $ne: false } })
          .sort({ order: 1, createdAt: -1 })
          .lean(),
      ]);

      return {
        siteContent,
        featuredProjects,
        projectsCount,
        services,
        whyWorkWithMe,
        recentBlogs,
        skills,
        experiences,
        education,
      };
    });

    return sendSuccess(res, data);
  } catch (err) {
    return next(err);
  }
}
