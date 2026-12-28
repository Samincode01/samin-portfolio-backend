import { Router } from "express";
import { requireAdmin } from "../middleware/requireAdmin.js";
import { validate } from "../middleware/validate.js";
import { objectIdParamSchema } from "../validators/common.validator.js";
import { updateSiteContentSchema } from "../validators/siteContent.validator.js";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../validators/project.validator.js";
import {
  createServiceSchema,
  updateServiceSchema,
} from "../validators/service.validator.js";
import {
  createWhyWorkWithMeSchema,
  updateWhyWorkWithMeSchema,
} from "../validators/whyWorkWithMe.validator.js";
import {
  createBlogSchema,
  updateBlogSchema,
} from "../validators/blog.validator.js";
import {
  createSkillSchema,
  updateSkillSchema,
} from "../validators/skill.validator.js";
import {
  createExperienceSchema,
  updateExperienceSchema,
} from "../validators/experience.validator.js";
import {
  createEducationSchema,
  updateEducationSchema,
} from "../validators/education.validator.js";
import {
  allowAdminSchema,
  revokeAdminSchema,
} from "../validators/access.validator.js";
import {
  getAdminSiteContent,
  updateSiteContent,
} from "../controllers/siteContent.controller.js";
import {
  getAdminProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";
import {
  getAdminServices,
  createService,
  updateService,
  deleteService,
} from "../controllers/service.controller.js";
import {
  getAdminWhyWorkWithMe,
  createWhyWorkWithMe,
  updateWhyWorkWithMe,
  deleteWhyWorkWithMe,
} from "../controllers/whyWorkWithMe.controller.js";
import {
  getAdminBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blog.controller.js";
import {
  getAdminSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from "../controllers/skill.controller.js";
import {
  getAdminExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from "../controllers/experience.controller.js";
import {
  getAdminEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} from "../controllers/education.controller.js";
import {
  getAccessOverview,
  allowAdmin,
  revokeAdmin,
} from "../controllers/access.controller.js";
import { resumeUploadMiddleware } from "../middleware/resumeUpload.js";
import {
  uploadResume,
  getAdminResumeInfo,
} from "../controllers/resume.controller.js";

const router = Router();

// Protect all admin routes with Better Auth session + ADMIN_EMAIL check
router.use(requireAdmin);

// Site Content (singleton)
router.get("/site-content", getAdminSiteContent);
router.put(
  "/site-content",
  validate(updateSiteContentSchema),
  updateSiteContent
);

// Projects
router.get("/projects", getAdminProjects);
router.post("/projects", validate(createProjectSchema), createProject);
router.put(
  "/projects/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateProjectSchema),
  updateProject
);
router.delete(
  "/projects/:id",
  validate(objectIdParamSchema, "params"),
  deleteProject
);

// Services
router.get("/services", getAdminServices);
router.post("/services", validate(createServiceSchema), createService);
router.put(
  "/services/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateServiceSchema),
  updateService
);
router.delete(
  "/services/:id",
  validate(objectIdParamSchema, "params"),
  deleteService
);

// Why Work With Me
router.get("/why-work-with-me", getAdminWhyWorkWithMe);
router.post(
  "/why-work-with-me",
  validate(createWhyWorkWithMeSchema),
  createWhyWorkWithMe
);
router.put(
  "/why-work-with-me/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateWhyWorkWithMeSchema),
  updateWhyWorkWithMe
);
router.delete(
  "/why-work-with-me/:id",
  validate(objectIdParamSchema, "params"),
  deleteWhyWorkWithMe
);

// Blogs
router.get("/blogs", getAdminBlogs);
router.post("/blogs", validate(createBlogSchema), createBlog);
router.put(
  "/blogs/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateBlogSchema),
  updateBlog
);
router.delete(
  "/blogs/:id",
  validate(objectIdParamSchema, "params"),
  deleteBlog
);

// Skills
router.get("/skills", getAdminSkills);
router.post("/skills", validate(createSkillSchema), createSkill);
router.put(
  "/skills/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateSkillSchema),
  updateSkill
);
router.delete(
  "/skills/:id",
  validate(objectIdParamSchema, "params"),
  deleteSkill
);

// Experience
router.get("/experiences", getAdminExperiences);
router.post("/experiences", validate(createExperienceSchema), createExperience);
router.put(
  "/experiences/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateExperienceSchema),
  updateExperience
);
router.delete(
  "/experiences/:id",
  validate(objectIdParamSchema, "params"),
  deleteExperience
);

// Education
router.get("/education", getAdminEducation);
router.post("/education", validate(createEducationSchema), createEducation);
router.put(
  "/education/:id",
  validate(objectIdParamSchema, "params"),
  validate(updateEducationSchema),
  updateEducation
);
router.delete(
  "/education/:id",
  validate(objectIdParamSchema, "params"),
  deleteEducation
);

// Admin Access & Allowed Users
router.get("/access", getAccessOverview);
router.post("/access/allow", validate(allowAdminSchema), allowAdmin);
router.delete("/access/revoke", validate(revokeAdminSchema), revokeAdmin);

// Resume PDF Upload & Info
router.get("/resume-info", getAdminResumeInfo);
router.post("/upload-resume", resumeUploadMiddleware, uploadResume);

export default router;
