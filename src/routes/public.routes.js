import { Router } from "express";
import { getHealth, getPortfolio } from "../controllers/portfolio.controller.js";
import { getProjects } from "../controllers/project.controller.js";
import { getBlogs, getBlogBySlug } from "../controllers/blog.controller.js";
import { getSkills } from "../controllers/skill.controller.js";
import { getExperiences } from "../controllers/experience.controller.js";
import { getEducation } from "../controllers/education.controller.js";
import { getResume } from "../controllers/resume.controller.js";

const router = Router();

router.get("/health", getHealth);
router.get("/portfolio", getPortfolio);
router.get("/projects", getProjects);
router.get("/blogs", getBlogs);
router.get("/blogs/:slug", getBlogBySlug);
router.get("/skills", getSkills);
router.get("/experiences", getExperiences);
router.get("/education", getEducation);
router.get("/resume", getResume);

export default router;
